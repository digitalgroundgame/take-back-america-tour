import { config, collection, fields } from '@keystatic/core';

export default config({
  storage:
    process.env.NODE_ENV === 'production'
      ? {
          kind: 'github',
          repo: 'digitalgroundgame/take-back-america-tour',
        }
      : { kind: 'local' },
  ui: {
    brand: {
      name: 'Take Back America Tour',
    },
    navigation: {
      Content: ['creators', 'events'],
    },
  },
  collections: {
    creators: collection({
      label: 'Creators',
      slugField: 'name',
      path: 'creators/*',
      entryLayout: 'form',
      columns: ['name'],
      schema: {
        photo: fields.image({
          label: 'Photo',
          directory: 'public/creators',
          publicPath: '/creators/',
          validation: { isRequired: true },
        }),
        name: fields.slug({ name: { label: 'Name' } }),
        instagram: fields.url({ label: 'Instagram' }),
        x: fields.url({ label: 'X' }),
        tiktok: fields.url({ label: 'TikTok' }),
        youtube: fields.url({ label: 'YouTube' }),
        discord: fields.url({ label: 'Discord' }),
        twitch: fields.url({ label: 'Twitch' }),
        threads: fields.url({ label: 'Threads' }),
        biography: fields.text({
          label: 'Biography',
          multiline: true,
        }),
        visible: fields.checkbox({
          label: 'Visible',
          defaultValue: true,
        }),
        website: fields.url({ label: 'Website' }),
      },
    }),
    events: collection({
      label: 'Events',
      slugField: 'location',
      path: 'events/*',
      entryLayout: 'form',
      columns: ['location', 'date', 'time'],
      schema: {
        location: fields.slug({ name: { label: 'Location' } }),
        address: fields.text({
          label: 'Address',
          multiline: true,
          validation: { isRequired: true },
        }),
        date: fields.date({
          label: 'Date',
          validation: { isRequired: true },
        }),
        time: fields.text({
          label: 'Time',
          validation: { isRequired: true },
        }),
        image: fields.image({
          label: 'Image',
          directory: 'public/events',
          publicPath: '/events/',
        }),
      },
    }),
  },
});
