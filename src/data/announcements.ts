import { POKEMON } from './pokemon'

// Tablón de anuncios (Menú del rancho). Este fichero es para editarlo a mano: el anuncio nuevo va el primero.

/** Grupo de Pokémon de un anuncio, con su título (p. ej. una rotación de jefes) */
export interface AnnouncementGroup {
  label: string
  speciesIds: number[]
}

export interface Announcement {
  /** Único y para siempre: con él se recuerda si el jugador ya lo ha visto */
  id: string
  /** Fecha de publicación, AAAA-MM-DD */
  date: string
  title: string
  text: string
  groups?: AnnouncementGroup[]
}

/** Anuncios del tablón, del más nuevo al más viejo; el primero sale en una ventana al entrar hasta que se ve */
export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'raids-2026-12-02',
    date: '2026-12-02',
    title: '¡Llegan los legendarios a las Raids!',
    text: 'La rotación Normal pasa a los legendarios: Articuno, Zapdos y Moltres (nivel 75, desde nivel 50 para entrar), y Mew y Mewtwo (nivel 80, desde nivel 55), todos con los premios más altos. En Difíciles, jefes de nivel 100 que piden nivel 80 para entrar y dan cinco veces esos premios.',
    groups: [
      {
        label: 'Normal',
        speciesIds: [POKEMON.Articuno, POKEMON.Zapdos, POKEMON.Moltres, POKEMON.Mew, POKEMON.Mewtwo],
      },
      {
        label: 'Difíciles',
        speciesIds: [POKEMON.Dragonite, POKEMON.Salamence, POKEMON.Ferropalmas, POKEMON.Melenaleteo],
      },
    ],
  },
  {
    id: 'raids-2026-11-23',
    date: '2026-11-23',
    title: '¡Nueva rotación de Raids!',
    text: 'Los jefes de la pestaña Raids han cambiado. En la rotación Normal salen uno tras otro, en orden, y cada uno pide un nivel mínimo para entrar en su sala. En Difíciles sale uno al azar cada vez: tienen más nivel y más vida, pero dan muchos más premios.',
    groups: [
      {
        label: 'Normal',
        speciesIds: [POKEMON.Eevee, POKEMON.Scyther, POKEMON.Pinsir, POKEMON.Lapras, POKEMON.Dragonite],
      },
      { label: 'Difíciles', speciesIds: [POKEMON.Togekiss, POKEMON.Altaria, POKEMON.Salamence] },
    ],
  },
  {
    id: 'ajustes-2026-11',
    date: '2026-11-18',
    title: 'Menta neutra, favoritos y más',
    text: 'En Tienda › Mentas tienes la nueva Menta neutra (10.000 ₽): pone la naturaleza Seria, que no sube ni baja nada. En la Trituradora ahora escribes cuántos tickets triturar, como en la Venta, y las dos tienen una sección de Favoritos para vender o triturar lo de tus favoritos sin quitarles el corazón. Cambiar tickets con 5 ★ en la ficha da lo mismo que venderlos en la Tienda. Al elegir una ruta completada verás cuántas paradas tiene. En la Torre, la EXP baja algo con los Pokémon de nivel alto (desde el 50). Y actualizar la app ya no pide hacerlo dos veces.',
  },
  {
    id: 'incursiones-programadas-2026-11',
    date: '2026-11-17',
    title: 'Incursiones programadas',
    text: 'Ahora las incursiones con otros entrenadores se quedan a una hora fija. Prográmala en Ruta › Incursiones o apúntate a una del Tablón, donde ves sus premios. Al apuntarte dejas una fianza (el 10% de tu dinero) que recuperas al hacer el checkin en la sala, que abre 10 minutos antes; si no vienes, se reparte entre los que sí. Activa en Ajustes › Notificaciones las de incursiones para enterarte cuando alguien programe una.',
    groups: [{ label: 'Jefes de las incursiones', speciesIds: [POKEMON.Nidoking, POKEMON.Nidoqueen, POKEMON.Gyarados] }],
  },
  {
    id: 'raids-2026-11',
    date: '2026-11-14',
    title: '¡Las Raids han rotado!',
    text: 'Hay jefes nuevos en la pestaña Raids. Los difíciles piden más nivel, pero dan bastantes más premios. Y, a partir de ahora, las novedades del juego las encontrarás en este Tablón de anuncios, en el Menú del rancho.',
    groups: [
      {
        label: 'Normal',
        speciesIds: [
          POKEMON.Charmander,
          POKEMON.Bulbasaur,
          POKEMON.Squirtle,
          POKEMON.Totodile,
          POKEMON.Cyndaquil,
          POKEMON.Chikorita,
          POKEMON.Chespin,
          POKEMON.Fennekin,
          POKEMON.Froakie,
        ],
      },
      { label: 'Difíciles', speciesIds: [POKEMON.Houndoom, POKEMON.Flygon, POKEMON.Articuno] },
    ],
  },
]

/** El anuncio más reciente, el que se avisa al entrar; undefined si el tablón está vacío */
export const LATEST_ANNOUNCEMENT: Announcement | undefined = ANNOUNCEMENTS[0]
