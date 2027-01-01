import {createElement} from 'react'
import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {customColorPicker} from 'sanity-plugin-color-input'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'


export default defineConfig({
    name: 'default',
    title: 'Kino Koneko',
    icon: () => createElement('img', {src: '/static/favicon-192.png', alt: '', style: {width: '100%', height: '100%'}}),

    projectId: 'g1i4dle8',
    dataset: 'production',

    plugins: [
        structureTool(),
        visionTool(),
        customColorPicker()
    ],

    schema: {
        types: schemaTypes,
    },
})
