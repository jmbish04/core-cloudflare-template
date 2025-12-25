import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Define the shape of GenUI content
export type GenUIContent =
    | { type: 'chart', data: any[], title?: string, xKey: string, yKey: string }
    | { type: 'weather', location: string, temperature: number, condition: string }
    | { type: 'json', data: any };

export const GenUIRegistry: React.FC<{ content: GenUIContent }> = ({ content }) => {
    switch (content.type) {
        case 'chart':
            return (
                <Card className="w-full h-[300px]">
                    <CardHeader>
                        <CardTitle>{content.title || 'Data Chart'}</CardTitle>
                    </CardHeader>
                    <CardContent className="h-[240px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={content.data}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey={content.xKey} />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey={content.yKey} stroke="#8884d8" />
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            );
        case 'weather':
            return (
                <Card className="w-64">
                    <CardHeader>
                        <CardTitle>Weather in {content.location}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-bold">{content.temperature}°</div>
                        <div className="text-muted-foreground">{content.condition}</div>
                    </CardContent>
                </Card>
            );
        case 'json':
            return (
                <Card className="w-full">
                    <CardHeader>
                        <CardTitle>Data View</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <pre className="bg-muted p-4 rounded-md overflow-auto text-xs">
                            {JSON.stringify(content.data, null, 2)}
                        </pre>
                    </CardContent>
                </Card>
            );
        default:
            return <div>Unsupported GenUI Type</div>;
    }
};
