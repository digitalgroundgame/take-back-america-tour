import { NextRequest, NextResponse } from 'next/server';
import { readFile, writeFile, mkdir, readdir, stat, unlink } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

const BASE_DIR = process.cwd();

// Helper to get the full file path (prevents directory traversal)
function getFilePath(filePath: string): string {
  const resolvedPath = path.resolve(BASE_DIR, filePath);
  if (!resolvedPath.startsWith(BASE_DIR)) {
    throw new Error('Invalid path: directory traversal not allowed');
  }
  return resolvedPath;
}

// Handle GET requests
export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;

  try {
    // File content request
    const filePath = searchParams.get('file');
    if (filePath) {
      const fullPath = getFilePath(filePath);
      if (!existsSync(fullPath)) {
        return NextResponse.json({ error: 'File not found' }, { status: 404 });
      }

      const content = await readFile(fullPath, 'utf-8');
      const stats = await stat(fullPath);

      // Return the raw file content for frontmatter parsing
      return new NextResponse(content, {
        headers: {
          'Content-Type': 'text/plain',
          'X-Last-Modified': stats.mtime.toISOString()
        }
      });
    }

    // List files in a directory
    const folder = searchParams.get('folder');
    const extension = searchParams.get('extension') || 'md';
    const depth = searchParams.get('depth');

    if (folder) {
      const folderPath = getFilePath(folder);
      if (!existsSync(folderPath)) {
        return NextResponse.json({ files: [] });
      }

      const files = await readdir(folderPath);
      const entries = await Promise.all(
        files
          .filter((f) => f.endsWith(`.${extension}`))
          .map(async (filename) => {
            const filePath = path.join(folderPath, filename);
            const stats = await stat(filePath);
            const slug = filename.replace(`.${extension}`, '');
            return {
              id: slug,
              slug,
              path: path.join(folder, filename),
              name: slug,
              size: stats.size,
              lastModified: stats.mtime.getTime()
            };
          })
      );

      return NextResponse.json({ files: entries });
    }

    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  } catch (error) {
    console.error('Decap CMS GET error:', error);
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}

// Handle POST requests (write operations)
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      action,
      filePath,
      content,
      folder,
      slug,
      extension = 'md',
      commitMessage
    } = body;

    switch (action) {
      case 'createFile':
      case 'updateFile': {
        const fullPath = getFilePath(filePath);
        const dir = path.dirname(fullPath);

        // Ensure directory exists
        if (!existsSync(dir)) {
          await mkdir(dir, { recursive: true });
        }

        // Write file content
        await writeFile(fullPath, content, 'utf-8');

        const stats = await stat(fullPath);
        return NextResponse.json({
          success: true,
          file: {
            path: filePath,
            slug,
            lastModified: stats.mtime.getTime()
          }
        });
      }

      case 'deleteFile': {
        const fullPath = getFilePath(filePath);
        if (existsSync(fullPath)) {
          await unlink(fullPath);
        }
        return NextResponse.json({ success: true });
      }

      case 'moveFile': {
        const { oldPath, newPath } = body;
        const fullOldPath = getFilePath(oldPath);
        const fullNewPath = getFilePath(newPath);
        const newDir = path.dirname(fullNewPath);

        // Ensure target directory exists
        if (!existsSync(newDir)) {
          await mkdir(newDir, { recursive: true });
        }

        // Move file
        await writeFile(fullNewPath, await readFile(fullOldPath, 'utf-8'), 'utf-8');
        await unlink(fullOldPath);

        const stats = await stat(fullNewPath);
        return NextResponse.json({
          success: true,
          file: {
            path: newPath,
            lastModified: stats.mtime.getTime()
          }
        });
      }

      default:
        return NextResponse.json({ error: 'Unknown action' }, { status: 400 });
    }
  } catch (error) {
    console.error('Decap CMS POST error:', error);
    return NextResponse.json(
      { error: (error as Error).message },
      { status: 500 }
    );
  }
}
