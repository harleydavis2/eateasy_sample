export interface StatsCardProps {
    title: string;
    value: string;
    description?: string;
    icon?: React.ElementType;
    trend?: string;
}

export default function StatsCard({ title, value, description, icon: Icon, trend }: StatsCardProps) {
    return (
        <div className="card">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
                {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
            </div>
            <div className="flex flex-col gap-1">
                <span className="text-2xl font-bold">{value}</span>
                {(description || trend) && (
                    <p className="text-xs text-muted-foreground">
                        {trend && <span className="text-green-600 font-medium mr-1">{trend}</span>}
                        {description}
                    </p>
                )}
            </div>
        </div>
    );
}
