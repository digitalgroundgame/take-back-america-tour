import { config, collection, fields } from '@keystatic/core';

export default config({
  storage: {
    kind: 'github',
    repo: 'digitalgroundgame/take-back-america-tour',
  },
  collections: {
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
