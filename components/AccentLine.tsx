export default function AccentLine() {
  return (
    <div className="w-full flex h-[4px] overflow-hidden rounded-full">
      <div className="flex-1 bg-blue-500"></div>
      <div className="flex-1 bg-red-500"></div>
      <div className="flex-1 bg-yellow-400"></div>
      <div className="flex-1 bg-green-500"></div>
    </div>
  );
}