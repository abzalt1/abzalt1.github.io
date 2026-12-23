// Renders ==phrase== as text highlighted with the yellow marker.
export default function Marked({ text }: { text: string }) {
    return <>{text.split('==').map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}</>;
}
