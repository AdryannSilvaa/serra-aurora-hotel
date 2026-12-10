import { Link } from '../components/Basicos.jsx';
import { useTitulo } from '../lib/hooks.js';

export default function NaoEncontrado() {
  useTitulo('Página não encontrada · Serra Aurora');
  return (
    <div className="pagina nao-encontrado">
      <div className="container">
        <span className="sobretitulo">Erro 404</span>
        <h1>Esta trilha <em>não leva a lugar nenhum.</em></h1>
        <p>A página não existe ou mudou de endereço.</p>
        <Link to="/" className="botao botao-primario">Voltar ao início</Link>
      </div>
    </div>
  );
}
