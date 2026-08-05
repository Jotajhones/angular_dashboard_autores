Passo 1: O Desafio Final (Projeto Tiro Curto)
Nome do Projeto: Dashboard de Autores e Publicações
API a ser consumida: JSONPlaceholder ([https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com))

O que você deve construir:
Uma aplicação de uma única página principal (mas com roteamento configurado) que exiba uma lista de autores e, ao clicar em um autor, exiba as publicações dele em um painel lateral ou inferior.

Requisitos Técnicos Obrigatórios:
Roteamento: A aplicação deve abrir em / e redirecionar automaticamente para a rota /autores.

Comunicação Pai-Filho e Filho-Pai-Filho: 

Crie um componente pai chamado AutoresDashboard.

Crie um componente filho AutorCard (que recebe os dados de um autor via input() e emite um evento com o ID do autor ao ser clicado via output()).

Crie um componente filho PostsList (que recebe o ID de um autor via input() e exibe as publicações dele).

O fluxo deve ser: AutorCard avisa o AutoresDashboard que foi clicado. O AutoresDashboard repassa esse ID selecionado para o PostsList.

Uso de APIs Reais (Sem dados estáticos):

Busque a lista de usuários no endpoint /users.

Busque as publicações no endpoint /posts?userId={ID_DO_AUTOR}.

Reatividade (Signals + RxJS):

Tenha uma barra de pesquisa no AutoresDashboard para filtrar a lista de autores por nome. Use a técnica de debounceTime (RxJS) que converte o texto para atualizar a lista na tela.

No componente PostsList, ao receber um novo ID via input(), converta esse Input (Signal) para Observable para disparar a requisição HTTP que busca os posts daquele autor específico, e então mostre na tela.

O que eu espero: Um código limpo, separação de responsabilidades (Serviços fazendo chamadas HTTP, Componentes gerenciando a tela) e o uso correto de Signals e Formulários/Inputs para a pesquisa. O CSS fica 100% livre e a seu critério.
