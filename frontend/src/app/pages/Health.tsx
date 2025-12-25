import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Activity, Database, Globe, Server, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

interface ServiceStatus {
    name: string;
    status: 'healthy' | 'degraded' | 'down';
    latency: string;
    lastChecked: string;
}

const services: ServiceStatus[] = [
    { name: 'Core Worker', status: 'healthy', latency: '45ms', lastChecked: 'Just now' },
    { name: 'Database (D1)', status: 'healthy', latency: '12ms', lastChecked: 'Just now' },
    { name: 'Vector DB', status: 'healthy', latency: '89ms', lastChecked: '1m ago' },
    { name: 'AI Gateway', status: 'degraded', latency: '450ms', lastChecked: '2m ago' },
    { name: 'Sandbox Env', status: 'down', latency: '-', lastChecked: '5m ago' },
];

const StatusBadge = ({ status }: { status: ServiceStatus['status'] }) => {
    switch (status) {
        case 'healthy':
            return <Badge variant="default" className="bg-emerald-500 hover:bg-emerald-600"><CheckCircle2 className="w-3 h-3 mr-1" /> Healthy</Badge>;
        case 'degraded':
            return <Badge variant="secondary" className="bg-yellow-500 text-white hover:bg-yellow-600"><AlertCircle className="w-3 h-3 mr-1" /> Degraded</Badge>;
        case 'down':
            return <Badge variant="destructive"><XCircle className="w-3 h-3 mr-1" /> Down</Badge>;
    }
};

export default function Health() {
    return (
        <div className="flex flex-col gap-6 p-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">System Health</h1>
                <p className="text-muted-foreground">Real-time status of the Colby Ecosystem services.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Global Status</CardTitle>
                        <Activity className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-emerald-500">Operational</div>
                        <p className="text-xs text-muted-foreground">All core systems functional</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Uptime (30d)</CardTitle>
                        <Server className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">99.9%</div>
                        <p className="text-xs text-muted-foreground">+0.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Agents</CardTitle>
                        <Globe className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">4</div>
                        <p className="text-xs text-muted-foreground">Orchestrator, RAG, Sandbox, Scraper</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Service Details</CardTitle>
                    <CardDescription>Detailed health metrics for individual components.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    {services.map((service, i) => (
                        <div key={service.name} className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="space-y-1">
                                    <p className="text-sm font-medium leading-none">{service.name}</p>
                                    <p className="text-xs text-muted-foreground">Latency: {service.latency}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-xs text-muted-foreground hidden sm:inline-block">Updated: {service.lastChecked}</span>
                                <StatusBadge status={service.status} />
                            </div>
                            {i < services.length - 1 && <Separator className="my-2" />}
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}