import React from 'react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MODEL_MAP } from "@/lib/models";

export interface ModelSelectorProps {
    selectedAgent: string;
    onAgentChange: (value: string) => void;
    selectedModel: string;
    onModelChange: (value: string) => void;
    className?: string;
}

export const ModelSelector: React.FC<ModelSelectorProps> = ({
    selectedAgent,
    onAgentChange,
    selectedModel,
    onModelChange,
    className
}) => {
    return (
        <div className={`flex items-center gap-4 ${className || ''}`}>
            <Select value={selectedAgent} onValueChange={onAgentChange}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select Agent" />
                </SelectTrigger>
                <SelectContent>
                    <SelectGroup>
                        <SelectLabel>Agents</SelectLabel>
                        <SelectItem value="orchestrator">Orchestrator</SelectItem>
                        <SelectItem value="rag">RAG Agent</SelectItem>
                        <SelectItem value="sandbox">Sandbox Agent</SelectItem>
                        <SelectItem value="scraper">Scraper Agent</SelectItem>
                    </SelectGroup>
                    <SelectGroup>
                        <SelectLabel>Mode</SelectLabel>
                        <SelectItem value="provider">Direct Model</SelectItem>
                    </SelectGroup>
                </SelectContent>
            </Select>

            {selectedAgent === 'provider' && (
                <Select value={selectedModel} onValueChange={onModelChange}>
                    <SelectTrigger className="w-[240px]">
                        <SelectValue placeholder="Select Model" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.entries(MODEL_MAP).map(([provider, models]) => (
                            <SelectGroup key={provider}>
                                <SelectLabel className="capitalize">{provider}</SelectLabel>
                                {models.map((model) => (
                                    <SelectItem key={model.id} value={model.id}>
                                        {model.id}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        ))}
                    </SelectContent>
                </Select>
            )}
        </div>
    );
};
