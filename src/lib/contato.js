// Validação do formulário de contato (sem back-end, a mensagem segue pelo WhatsApp).
export function validarContato({ nome, telefone, email, mensagem }) {
  const erros = {};
  if (nome.trim().length < 3) erros.nome = 'Informe seu nome.';
  const digitos = telefone.replace(/\D/g, '');
  if (digitos.length < 10 || digitos.length > 13) erros.telefone = 'Telefone com DDD.';
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) erros.email = 'E-mail inválido.';
  if (mensagem.trim().length < 10) erros.mensagem = 'Conte um pouco mais (10 caracteres ou mais).';
  return erros;
}
