
interface LabelProps {
    name: string;
}

export function Label({ name }: LabelProps) {
    return (
        <div
            className="bg-gray-200 text-gray-800 px-3 py-1 rounded-full text-sm hover:bg-gray-300 transition-colors cursor-default">
            {name}
        </div>
    )
}