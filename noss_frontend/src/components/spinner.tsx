type LoadingSpinnerProps = {
  size?: number;
  thickness?: number;
};

export default function LoadingSpinner({
  size = 20,
  thickness = 4,
}: LoadingSpinnerProps) {
  return (
    <div className="flex items-center justify-center w-full h-full">
      <div
        className="border-gray-300 border-t-transparent rounded-full animate-spin"
        style={{
          width: size,
          height: size,
          borderWidth: thickness,
        }}
      ></div>
    </div>
  );
}
