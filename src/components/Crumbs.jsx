import { Link } from '../router/Router.jsx';

/* Percorso di navigazione: [[testo, indirizzo], …]; l'ultima voce è la pagina corrente */
export default function Crumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      {items.map(([label, to], i) => (
        <span key={label} className="crumb">
          {i > 0 && <span aria-hidden="true">/</span>}
          {to && i < items.length - 1 ? <Link to={to}>{label}</Link> : <span aria-current="page">{label}</span>}
        </span>
      ))}
    </nav>
  );
}
