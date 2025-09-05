import KraljicMatrix from "@/components/matrix/kraljic-matrix";

export default function Matrix() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" data-testid="matrix-page">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground">Kraljic Matrix</h1>
        <p className="text-muted-foreground mt-2">
          Interactive supplier positioning based on profit impact and supply risk
        </p>
      </div>
      
      <KraljicMatrix />
    </div>
  );
}
