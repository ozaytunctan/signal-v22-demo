import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'search',
    renderMode: RenderMode.Client, // Client tarafında render oluyor. CSG
  },
  {
    path:'pokemons',
    renderMode: RenderMode.Server,// server side  tarafında
  },
  {
    path:'parent',
    renderMode: RenderMode.Prerender, //SSG static site generation
  },
  {
    path: '**',
    renderMode: RenderMode.Server, // SSR
  },
];
