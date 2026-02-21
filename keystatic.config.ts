import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
    storage: {
        kind: 'local',
    },
    singletons: {
        hero: singleton({
            label: 'Hero Section',
            path: 'src/content/hero',
            schema: {
                title: fields.text({ label: 'Title', defaultValue: 'Find Your Next Hidden Gem' }),
                tagline: fields.text({ label: 'Tagline', defaultValue: 'Discover Hidden Corners of Your City' }),
                image: fields.image({
                    label: 'Hero Image',
                    directory: 'public/content/hero',
                    publicPath: '/content/hero',
                }),
            },
        }),
        benefits: singleton({
            label: 'Benefits Section',
            path: 'src/content/benefits',
            schema: {
                title: fields.text({ label: 'Main Title', defaultValue: 'Why Choose TripSnap?' }),
                description: fields.text({ label: 'Description', defaultValue: 'We make travel spontaneous, easy, and authentic for everyone.' }),
                image: fields.image({
                    label: 'Section Image',
                    directory: 'public/content/benefits',
                    publicPath: '/content/benefits',
                }),
                items: fields.array(
                    fields.object({
                        title: fields.text({ label: 'Benefit Title' }),
                        description: fields.text({ label: 'Benefit Description' }),
                        icon: fields.select({
                            label: 'Icon',
                            options: [
                                { label: 'Map', value: 'Map' },
                                { label: 'Zap', value: 'Zap' },
                                { label: 'Heart', value: 'Heart' },
                                { label: 'Shield', value: 'Shield' },
                            ],
                            defaultValue: 'Map',
                        }),
                    }),
                    {
                        label: 'Benefits List',
                        itemLabel: (props) => props.fields.title.value || 'New Benefit',
                    }
                ),
            },
        }),
        exploration: singleton({
            label: 'Default Cards',
            path: 'src/content/exploration',
            schema: {
                featuredSpots: fields.array(
                    fields.relationship({
                        label: 'Featured Spot',
                        collection: 'spots',
                    }),
                    {
                        label: 'Featured Spots (Default Cards)',
                        itemLabel: (props) => props.value || 'Select a spot',
                    }
                ),
            },
        }),
    },
    collections: {
        cities: collection({
            label: 'Cities',
            slugField: 'name',
            path: 'src/content/cities/*',
            format: { data: 'json' },
            schema: {
                name: fields.slug({ name: { label: 'Name' } }),
            },
        }),
        spots: collection({
            label: 'Hidden Gems',
            slugField: 'name',
            path: 'src/content/spots/*',
            format: { data: 'json' },
            schema: {
                name: fields.slug({ name: { label: 'Name' } }),
                city: fields.relationship({
                    label: 'City',
                    collection: 'cities',
                }),
                image: fields.image({
                    label: 'Spot Image',
                    directory: 'public/content/spots',
                    publicPath: '/content/spots',
                }),
                description: fields.text({
                    label: 'Description',
                    multiline: true,
                    description: 'Keep under 150 characters for best display.'
                }),
                category: fields.select({
                    label: 'Category',
                    options: [
                        { label: 'Food', value: 'Food' },
                        { label: 'Culture', value: 'Culture' },
                        { label: 'Nature', value: 'Nature' },
                        { label: 'Activities', value: 'Activities' },
                        { label: 'Viewpoint', value: 'Viewpoint' },
                    ],
                    defaultValue: 'Food',
                }),
                budget: fields.select({
                    label: 'Budget Level',
                    options: [
                        { label: 'Free', value: 'Free' },
                        { label: 'Low ($)', value: 'Low' },
                        { label: 'Medium ($$)', value: 'Medium' },
                        { label: 'High ($$$)', value: 'High' },
                    ],
                    defaultValue: 'Medium',
                }),
                duration: fields.select({
                    label: 'Visit Duration',
                    options: [
                        { label: '< 1 hour', value: '<1h' },
                        { label: '1–2 hours', value: '1-2h' },
                        { label: '2+ hours', value: '2h+' },
                    ],
                    defaultValue: '1-2h',
                }),
                travelTime: fields.text({ label: 'Travel Time (e.g., 10 mins)' }),
                rating: fields.number({ label: 'Rating', validation: { min: 0, max: 5 } }),
            },
        }),
    },
});
