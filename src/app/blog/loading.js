// Estado de carga de /blog: esqueletos del mismo tamaño que las tarjetas (sin
// salto de layout) y aviso de texto con role="status".
const SKELETONS = ['a', 'b', 'c'];

export default function BlogLoading() {
  return (
    <div className="rd">
      <div className="wrap blog-loading">
        <p className="results-bar" role="status">
          <span>Cargando análisis…</span>
        </p>
        <div className="grid-cards" aria-hidden="true">
          {SKELETONS.map((k) => (
            <div key={k} className="card frame skeleton">
              <div className="thumb" />
              <div className="cbody">
                <i className="sk w80" />
                <i className="sk w60" />
                <i className="sk w40" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
