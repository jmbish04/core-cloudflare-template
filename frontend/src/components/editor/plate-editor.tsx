import React from 'react';
import { Plate, usePlateEditor } from 'platejs/react';

type Value = any;
import { BasicNodesKit } from '@/components/editor/plugins/basic-nodes-kit';
import { Editor, EditorContainer } from '@/components/ui/editor';
import { FixedToolbar } from '@/components/ui/fixed-toolbar';
// import { FixedToolbarButtons } from '@/components/editor/plugins/fixed-toolbar-buttons'; // I need to check if this exists or if I need to build it manually
// Wait, the CLI output didn't mention `fixed-toolbar-buttons.tsx`. 
// The guide manually adds buttons in the example: 
// <MarkToolbarButton ...>
// <ToolbarButton ...>

// Let's stick to the manual button construction as per the guide for now, 
// or check if I can make a reusable toolbar buttons component. 
// For now, I'll put the buttons directly in the generic component.

import { MarkToolbarButton } from '@/components/ui/mark-toolbar-button';
import { ToolbarButton } from '@/components/ui/toolbar';

// Basic initial value
const initialValue: Value = [
    {
        type: 'h1',
        children: [{ text: 'Welcome to Plate Editor' }],
    },
    {
        type: 'p',
        children: [
            { text: 'This is a ' },
            { text: 'rich text editor', bold: true },
            { text: ' built with Plate and Shadcn UI.' },
        ],
    },
];

export function PlateEditor() {
    const editor = usePlateEditor({
        plugins: [
            ...BasicNodesKit
        ],
        value: () => {
            const savedValue = localStorage.getItem('plate-editor-content');
            return savedValue ? JSON.parse(savedValue) : initialValue;
        },
    });

    return (
        <Plate
            editor={editor}
            onChange={({ value }: { value: Value }) => {
                localStorage.setItem('plate-editor-content', JSON.stringify(value));
            }}
        >
            <FixedToolbar className="flex justify-start gap-1 rounded-t-lg bg-background border-b p-2">
                {/* Element Toolbar Buttons - needing access to editor.tf which might require casting or specific plugin types if TS complains, but usually it's fine */}
                {/* We need to be careful with `editor.tf`. In updated Plate, specific transforms are likely namespace based or we use helpers. 
            The guide uses `editor.tf.h1.toggle()`. 
            I'll check if `BasicNodesKit` includes the plugins that provide these transforms.
        */}

                <MarkToolbarButton nodeType="bold" tooltip="Bold (⌘+B)">B</MarkToolbarButton>
                <MarkToolbarButton nodeType="italic" tooltip="Italic (⌘+I)">I</MarkToolbarButton>
                <MarkToolbarButton nodeType="underline" tooltip="Underline (⌘+U)">U</MarkToolbarButton>
                <MarkToolbarButton nodeType="code" tooltip="Code (⌘+E)">{'</>'}</MarkToolbarButton>

                {/* We can add more specific buttons if we import the specific plugins or check how BasicNodesKit names them */}
            </FixedToolbar>

            <EditorContainer>
                <Editor
                    placeholder="Type your amazing content here..."
                    className="min-h-[300px] p-4"
                />
            </EditorContainer>
        </Plate>
    );
}
