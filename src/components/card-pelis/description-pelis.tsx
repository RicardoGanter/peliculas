interface MovieData {
  description?: string;
}

export const Descripción = ({ movieData }: { movieData: MovieData }) => {
  return (
    <div className="w-full space-y-1">
      <h4 className="font-semibold text-primary text-sm">Descripción:</h4>
      <div className="text-secondary-foreground text-sm leading-relaxed max-h-20 overflow-y-auto">
        {movieData.description}
      </div>
    </div>
  )
}