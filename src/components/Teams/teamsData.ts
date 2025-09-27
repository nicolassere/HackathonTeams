
export interface TeamMember {
    id: string;
    name: string;
    role: 'hacker' | 'mentor';
    image: string;
    specialization?: string;
    country?: string;
    university?: string;
}

export interface Team {
    id: string;
    name: string;
    number: number;
    members: TeamMember[];
    status: 'forming' | 'ready' | 'working';
    tags?: string[];
}

// =======================
// Data
// =======================
export const teamsData: Team[] = [
    {
        id: 'team-1',
        name: 'Team 1',
        number: 1,
        status: 'ready',
        tags: [],
        members: [
              { id: 'julian-melmer-stiefkens', name: 'Julián Melmer', role: 'hacker', image: '/quantum_hackaton/img/teams/team1/julianmelmerstiefkens.jpg' , country: 'Argentina', university: 'Universidad de Buenos Aires'},
            { id: 'ruan-luiz-molgero-lopes', name: 'Ruan Molgero', role: 'mentor', image: '/quantum_hackaton/img/teams/team1/ruanluizmolgerolopes.jpg' , country: 'Brasil', university: 'Universidade Federal de Santa Catarina (UFSC)'},
            { id: 'julisa-antonia-figueroa-rivas', name: 'Julisa Figueroa', role: 'hacker', image: '/quantum_hackaton/img/teams/team1/julisafigueroa.JPG' , country: 'Chile', university: 'Universidad del Bío-Bío'},
            { id: 'junior-alejandro-gomez-alarcon', name: 'Junior Gómez', role: 'hacker', image: '/quantum_hackaton/img/teams/team1/junioralejandrogomezalarcon.jpg' , country: 'Colombia', university: 'Universidad del Valle'},
            { id: 'carlos-salomon-troya-nunez', name: 'Carlos Troya', role: 'hacker', image: '/quantum_hackaton/img/teams/team1/carlossalomontroyanunez.jpg' , country: 'Paraguay', university: 'Universidad Católica Nuestra Señora de la Asunción (UC)'},
            { id: 'paolo-congora', name: 'Paolo Cóngora', role: 'hacker', image: '/quantum_hackaton/img/teams/team1/paolocongora.png', country: 'Perú', university: 'Universidad Nacional Mayor de San Marcos'},
            { id: 'mario-leyser-vilca-zamora', name: 'Mario Vilca', role: 'hacker', image: '/quantum_hackaton/img/teams/team1/marioleyservilcazamora.jpg' , country: 'Perú', university: 'Universidad Nacional Mayor de San Marcos'},
            { id: 'josefina-cardozo', name: 'Josefina Cardozo', role: 'hacker', image: '/quantum_hackaton/img/teams/team1/josefinacardozo.jpeg' , country: 'Uruguay', university: 'Universidad de la República'},
            { id: 'felipe-guasch', name: 'Felipe Guasch', role: 'hacker', image: '/quantum_hackaton/img/teams/team1/felipeguasch.jpeg' , country: 'Uruguay', university: 'Universidad de Montevideo'},
            { id: 'federico-fiudio', name: 'Federico Fuidio', role: 'mentor', image: '/quantum_hackaton/img/teams/team1/federicofuidio.jpeg', country: 'Uruguay', university: 'Universidad de Montevideo'}
        ]
    },
    {
        id: 'team-2',
        name: 'Team 2',
        number: 2,
        status: 'ready',
        tags: [],
        members: [
            { id: 'antonella-abril-berzzotti', name: 'Antonella Berzzotti', role: 'hacker', image: '/quantum_hackaton/img/teams/team2/antonellaabrilberzzotti.jpeg' , country: 'Argentina', university: 'Universidad de Buenos Aires'},
            { id: 'gabriel-nicolas-perero', name: 'Gabriel Perero', role: 'hacker', image: '/quantum_hackaton/img/teams/team2/gabrielnicolasperero.jpg' , country: 'Argentina', university: 'Universidad Autónoma de Entre Ríos'},
            { id: 'joaquin-alonso-molina-ulloa', name: 'Joaquín Molina', role: 'mentor', image: '/quantum_hackaton/img/teams/team2/joaquinalonsomolinaulloa.jpg', country: 'Chile', university: 'Pontificia Universidad Católica de Chile' },
            { id: 'julian-armando-aros-gonzalez', name: 'Julián Aros', role: 'hacker', image: '/quantum_hackaton/img/teams/team2/julianarmandoarosgonzalez.jpg', country: 'Colombia', university: 'Universidad Distrital Francisco José de Caldas' },
            { id: 'dante-rubio', name: 'Dante Rubio', role: 'hacker', image: '/quantum_hackaton/img/teams/team2/danterubio.jpg', country: 'Colombia', university: 'Universidad Nacional de Colombia' },
            { id: 'raul-sanchez-grande', name: 'Raúl Sánchez', role: 'hacker', image: '/quantum_hackaton/img/teams/team2/raulsanchezgrande.jpg', country: 'México', university: 'Universidad Nacional Autónoma de México'},
            { id: 'andres-guillermo-carranza-sandoval', name: 'Andres Carranza', role: 'hacker', image: '/quantum_hackaton/img/teams/team2/andresguillermocarranzasandoval.jpg' , country: 'Perú', university: 'Universidad Nacional Mayor de San Marcos'},
            { id: 'joaquin-andres-fontana-albornoz', name: 'Joaquin Fontana', role: 'hacker', image: '/quantum_hackaton/img/teams/team2/joaquinandresfontanaalbornoz.jpg', country: 'Uruguay', university: 'Universidad de la República' },
            { id: 'micaela-lorenzo-petruskevicius', name: 'Micaela Lorenzo', role: 'hacker', image: '/quantum_hackaton/img/teams/team2/micaelalorenzopetruskevicius.jpg' , country: 'Uruguay', university: 'Universidad de la República'},
            { id: 'sebastian-omar-rodriguez-falcon', name: 'Sebastián Rodríguez', role: 'mentor', image: '/quantum_hackaton/img/teams/team2/sebastianomarodriguezfalcon.jpg', country: 'Perú', university: 'Pontificia Universidad Católica del Perú' }
        ]
    },
    {
        id: 'team-3',
        name: 'Team 3',
        number: 3,
        status: 'ready',
        tags: [],
        members: [
            { id: 'hugo-antonio-domigos-correia', name: 'Hugo  Domigos', role: 'hacker', image: '/quantum_hackaton/img/teams/team3/hugoantoniodomigoscorreia.jpeg', country: 'Brasil', university: 'Universidade de Pernambuco' },
            { id: 'samuel-vutukuri', name: 'Samuel Vutukuri', role: 'hacker', image: '/quantum_hackaton/img/teams/team3/samuelvutukuri.jpeg', country: 'Chile', university: 'Universidad Técnica Federico Santa María' },
            { id: 'german-dario-diaz-agreda', name: 'Germán  Díaz ', role: 'hacker', image: '/quantum_hackaton/img/teams/team3/germandariodiazagreda.png', country: 'Colombia', university: 'Universidad del Cauca' },
            { id: 'ana-isabel-hernandez-munoz', name: 'Ana  Hernández ', role: 'hacker', image: '/quantum_hackaton/img/teams/team3/anaisabelhernandezmunoz.jpg', country: 'Costa Rica', university: 'Instituto Tecnológico de Costa Rica' },
            { id: 'danny-alfonso-valerio-ramírez', name: 'Danny Valerio', role: 'hacker', image: '/quantum_hackaton/img/teams/team3/dannyalfonsovalerioramirez.png', country: 'Costa Rica', university: 'Universidad CENFOTEC' },

            { id: 'german-alexander-granados-weisson', name: 'Germán  Granados ', role: 'mentor', image: '/quantum_hackaton/img/teams/team3/germanalexandergranadosweisson.png' , country: 'Ecuador', university: 'Escuela Superior Politécnica del Litoral (ESPOL)'},
            { id: 'maria-julia-pareja-abarca', name: 'Maria  Pareja ', role: 'hacker', image: '/quantum_hackaton/img/teams/team3/mariajuliaparejaabarca.jpg', country: 'Perú', university: 'Universidad Católica de Santa María' },
            { id: 'bruno-matonte', name: 'Bruno Matonte', role: 'hacker', image: '/quantum_hackaton/img/teams/team3/brunomatonte.jpeg', country: 'Uruguay', university: 'Universidad de la República' },
            { id: 'luis-ignacio-moreno', name: 'Ignacio Moreno', role: 'hacker', image: '/quantum_hackaton/img/teams/team3/luisignaciomoreno.png' , country: 'Uruguay', university: 'Universidad de Montevideo'},
            { id: 'mateo-stipanicic', name: 'Mateo Stipanicic', role: 'mentor', image: '/quantum_hackaton/img/teams/team3/mateostipanicic.jpg', country: 'Uruguay', university: 'Universidad de Montevideo'}
        ]
    },
    {
        id: 'team-4',
        name: 'Team 4',
        number: 4,
        status: 'forming',
        tags: [],
        members: [
            { id: 'davi-barbosa-de-medeiros', name: 'Davi Barbosa de Medeiros', role: 'hacker', image: '/quantum_hackaton/img/teams/team4/davibarbosademedeiros.jpg', country: 'Brasil', university: 'Universidade de Pernambuco' },
            { id: 'bastian-felipe-wohlwend-pacheco', name: 'Bastian  Wohlwend ', role: 'hacker', image: '/quantum_hackaton/img/teams/team4/bastianfelipewohlwendpacheco.jpg', country: 'Chile', university: 'Universidad Técnica Federico Santa María' },
            { id: 'melissa-varela-alvarez', name: 'Melissa  Varela ', role: 'hacker', image: '/quantum_hackaton/img/teams/team4/melissavarelaalvarez.jpg', country: 'Colombia', university: 'Universidad del Valle' },
            { id: 'miranda-cavalie-guillen', name: 'Miranda Cavalie ', role: 'hacker', image: '/quantum_hackaton/img/teams/team4/mirandacavalieguillen.png', country: 'Peru', university: 'Universidad del Pacífico' },
            { id: 'kelvin-andrei-cahuana-condori', name: 'Kelvin Cahuana', role: 'hacker', image: '/quantum_hackaton/img/teams/team4/kelvinandreicahuanacondori.png', country: 'Peru', university: 'Universidad de Ingeniería y Tecnología (UTEC)' },

            { id: 'juan-manuel-appoloni-alvarez', name: 'Juan Manuel Appoloni ', role: 'hacker', image: '/quantum_hackaton/img/teams/team4/juanmanuelappolonialvarez.jpeg' , country: 'Uruguay', university: 'Universidad de la República'},
            { id: 'mauricio-genta-enriquez-sarano', name: 'Mauricio Genta', role: 'hacker', image: '/quantum_hackaton/img/teams/team4/mauriciogentaenriquezsarano.png' , country: 'Uruguay', university: 'Universidad de la República'},
            { id: 'rodrigo-sotelo', name: 'Rodrigo Sotelo', role: 'hacker', image: '/quantum_hackaton/img/teams/team4/rodrigosotelo.jpeg', country: 'Uruguay', university: 'Universidad de Montevideo' },
            { id: 'cecilia-silva-da-costa-botelho', name: 'Cecilia Silva da Costa ', role: 'mentor', image: '/quantum_hackaton/img/teams/team4/ceciliasilvadacostabotelho.png', country: 'Brasil', university: 'Universidade de Pernambuco' },
            { id: 'william-aguilar-calvo',        name: 'William Aguilar-Calvo',       role: 'mentor', image: '/quantum_hackaton/img/teams/team8/williamaguilarcalvo.png',     country: 'Costa Rica', university: 'Universidad CENFOTEC' }
        ]
    },
    {
        id: 'team-5',
        name: 'Team 5',
        number: 5,
        status: 'forming',
        tags: [],
        members: [
            { id: 'daglio-matias-agustin', name: 'Daglio Matias ', role: 'hacker', image: '/quantum_hackaton/img/teams/team5/dagliomatiasagustin.jpg', country: 'Argentina', university: 'Universidad Nacional de La Plata' },
            { id: 'lucas-burdman', name: 'Lucas Burdman', role: 'hacker', image: '/quantum_hackaton/img/teams/team5/lucasburdman.jpg' , country: 'Argentina', university: 'Universidad de Buenos Aires'},
            { id: 'estefany-beatriz-bica-curbelo', name: 'Estefany Bica ', role: 'hacker', image: '/quantum_hackaton/img/teams/team1/estefanybeatrizbicacurbelo.jpg', country: 'Uruguay', university: 'Universidad de la República'},
            { id: 'daniel-eduardo-zuluaga-escobar', name: 'Daniel Zuluaga ', role: 'hacker', image: '/quantum_hackaton/img/teams/team5/danieleduardozuluagaescobar.jpg', country: 'Colombia', university: 'Universidad del Valle' },
            { id: 'ariana-camila-lopez-julcarima', name: 'Ariana López ', role: 'hacker', image: '/quantum_hackaton/img/teams/team5/arianacamilalopezjulcarima.jpg' , country: 'Peru', university: 'Universidad Nacional de Ingeniería'},
            { id: 'jose-alessandro-quispe-cabello', name: 'Jose Quispe', role: 'hacker', image: '/quantum_hackaton/img/teams/team5/josealessandroquispecabello.png', country: 'Perú', university: 'Universidad Nacional Mayor de San Marcos' },

            { id: 'diogo-fernando-santos-lacerda-da-silva', name: 'Diogo Santos ', role: 'hacker', image: '/quantum_hackaton/img/teams/team5/diogofernandosantoslacerdadasilva.jpg', country: 'Brasil', university: 'Universidade de Pernambuco' },
            { id: 'mateo-vidal', name: 'Mateo Vidal', role: 'hacker', image: '/quantum_hackaton/img/teams/team5/mateovidal.jpg', country: 'Uruguay', university: 'Universidad de la República' },
            { id: 'matias-bilkis', name: 'Matias Bilkis', role: 'mentor', image: '/quantum_hackaton/img/teams/team5/matiasbilkis.jpeg', country: 'Argentina', university: 'Universitat Autònoma de Barcelona (UAB)' },
            { id: 'cesar-augusto-do-amaral', name: 'Cesar Augusto do Amaral', role: 'mentor', image: '/quantum_hackaton/img/teams/team5/cesaraugustodoamaral.jpg', country: 'Brasil', university: 'Universidade Federal de Santa Catarina (UFSC)' }
        ]
    },
    {
        id: 'team-6',
        name: 'Team 6',
        number: 6,
        status: 'forming',
        tags: [],
        members: [
            { id: 'jose-ignacio-fuentes-yanez', name: 'José Ignacio Fuentes', role: 'hacker', image: '/quantum_hackaton/img/teams/team6/joseignaciofuentesyanez.JPG', country: 'Chile', university: 'Universidad del Bío-Bío' },
            { id: 'dereck-alberto-villalobos-quesada', name: 'Dereck Villalobos', role: 'hacker', image: '/quantum_hackaton/img/teams/team6/dereckalbertovillalobosquesada.png', country: 'Costa Rica', university: 'Universidad Fidélitas' },
            { id: 'francini-corrales-garro', name: 'Francini Corrales', role: 'hacker', image: '/quantum_hackaton/img/teams/team6/francinicorralesgarro.jpg', country: 'Costa Rica', university: 'Universidad CENFOTEC' },

            { id: 'alejandra-jeanela-miranda-chiquito', name: 'Alejandra Miranda', role: 'hacker', image: '/quantum_hackaton/img/teams/team6/alejandrajeanelamirandachiquito.jpg', country: 'Ecuador', university: 'Universidad Yachay Tech' },
            { id: 'gustavo-adolfo-galeano-duarte', name: 'Gustavo  Galeano ', role: 'hacker', image: '/quantum_hackaton/img/teams/team6/gustavoadolfogaleanoduarte.png', country: 'Paraguay', university: 'Universidad Nacional de Asunción' },
            { id: 'pedro-medrano', name: 'Pedro Barazorda', role: 'hacker', image: '/quantum_hackaton/img/teams/team6/pedromedrano.jpg', country: 'Perú', university: 'Universidad Nacional Mayor de San Marcos' },

            { id: 'kawan-de-brito-bezerra', name: 'Kawan de Brito', role: 'mentor', image: '/quantum_hackaton/img/teams/team6/kawandebritobezerra.png', country: 'Brasil', university: 'Universidade de Pernambuco' },
            { id: 'hernan-gyalog', name: 'Hernán Gyalog', role: 'hacker', image: '/quantum_hackaton/img/teams/team6/hernangyalog.jpg', country: 'Uruguay', university: 'Universidad de la República' },
            { id: 'stefano-caiafa-morel', name: 'Stefano Caiafa', role: 'hacker', image: '/quantum_hackaton/img/teams/team6/stefanocaiafamorel.JPG' , country: 'Uruguay', university: 'Universidad ORT Uruguay'},
            { id: 'marco-zunino', name: 'Marco Zunino', role: 'mentor', image: '/quantum_hackaton/img/teams/team6/marcozunino.jpeg', country: 'Uruguay', university: 'Universidad de Montevideo' }
        ]
    },
    {
        id: 'team-7',
        name: 'Team 7',
        number: 7,
        status: 'forming',
        tags: [],
        members: [
            { id: 'bustos-gorostegui-juan-ignacio', name: 'Juan Ignacio Bustos', role: 'hacker', image: '/quantum_hackaton/img/teams/team7/bustosgorosteguijuanignacio.jpg', country: 'Argentina', university: 'Universidad de Buenos Aires' },
            { id: 'benjamin-ivan-lopez-fuenzalida', name: 'Benjamín López', role: 'hacker', image: '/quantum_hackaton/img/teams/team7/benjaminivanlopezfuenzalida.jpeg' , country: 'Chile', university: 'Universidad Técnica Federico Santa María'},
            { id: 'natalia-amortegui-castano', name: 'Natalia Amortegui', role: 'hacker', image: '/quantum_hackaton/img/teams/team7/nataliaamorteguicastano.jpg' , country: 'Colombia', university: 'Universidad Tecnológica de Pereira'},
            { id: 'ernesto-pablo-lana-ulloa', name: 'Ernesto Lana', role: 'hacker', image: '/quantum_hackaton/img/teams/team7/ernestopablalanaulloa.jpg', country: 'Ecuador' },
            {id: 'leonardo-david-solis-rodriguez', name: 'Leonardo Solis', role: 'hacker', image: '/quantum_hackaton/img/teams/team7/leonardodavidsolisrodriguez.jpeg', country: 'México', university: 'UNAM'},
            { id: 'pedro-antonio-gonzales-sanchez', name: 'Pedro Gonzales', role: 'hacker', image: '/quantum_hackaton/img/teams/team7/pedroantoniogonzalessanchez.jpeg' , country: 'Perú', university: 'Universidade Estadual de Campinas'},
            { id: 'alan-joskowicz', name: 'Alan Joskowicz', role: 'hacker', image: '/quantum_hackaton/img/teams/team7/alanjoskowicz.jpg', country: 'Uruguay', university: 'Universidad de la República' },
            { id: 'camila-ferreira', name: 'Camila Ferreira', role: 'hacker', image: '/quantum_hackaton/img/teams/team7/camilaferreira.jpg', country: 'Uruguay', university: 'Universidad de Montevideo' },
            { id: 'rafael-granza-de-mello', name: 'Rafael Granza De Mello', role: 'mentor', image: '/quantum_hackaton/img/teams/team7/rafaelgranzademello.jpeg', country: 'Brasil', university: 'Universidade do Estado de Santa Catarina (UDESC)' },
            { id: 'talita-paes-de-bastos', name: 'Talita Paes de Bastos', role: 'mentor', image: '/quantum_hackaton/img/teams/team7/talitapaesdebastos.png', country: 'Brasil', university: 'Universidade Tecnológica Federal do Paraná (UTFPR)' },
        ]
    },
    {
        id: 'team-8',
        name: 'Team 8',
        number: 8,
        status: 'forming',
        tags: [],
        members: [
            { id: 'cadaa-facundo', name: 'Cadaa Facundo', role: 'hacker', image: '/quantum_hackaton/img/teams/team8/cadaafacundo.jpeg', country: 'Argentina', university: 'Universidad Nacional de La Plata' },
            { id: 'kaua-ribeiro-de-sousa', name: 'Kauã Ribeiro de Sousa', role: 'hacker', image: '/quantum_hackaton/img/teams/team8/kauaribeirodesousa.png', country: 'Brasil', university: 'Universidade Federal do Ceará' },

            { id: 'sebastian-andres-jouannet-contreras', name: 'Sebastian Jouannet', role: 'mentor', image: '/quantum_hackaton/img/teams/team8/sebastianandresjouannetcontreras.png' , country: 'Chile', university: 'Universidad del Bío-Bío'},
            { id: 'ingrid-daiana-cuevas-ruiz', name: 'Ingrid Cuevas', role: 'hacker', image: '/quantum_hackaton/img/teams/team8/ingriddaianacuevasruiz.png', country: 'Colombia', university: 'Universidad Distrital Francisco José de Caldas' },
            { id: 'laura-tenjo-patino', name: 'Laura Tenjo Patiño', role: 'hacker', image: '/quantum_hackaton/img/teams/team8/lauratenjopatino.jpeg' , country: 'Colombia', university: 'Universidad Nacional de Colombia'},
            { id: 'benjamin-sanchez-hernandez', name: 'Benjamín Sánchez', role: 'hacker', image: '/quantum_hackaton/img/teams/team8/benjaminsanchezhernandez.jpg' , country: 'México', university: 'Universidad Nacional Autónoma de México'},
            { id: 'iago-machado-spillere', name: 'Iago Machado', role: 'hacker', image: '/quantum_hackaton/img/teams/team8/iagomachadospillere.jpg' , country: 'Uruguay', university: 'Universidad de Montevideo'},
            { id: 'herbert-joaquin-diaz-moraga', name: 'Herbert Díaz', role: 'mentor', image: '/quantum_hackaton/img/teams/team8/herbertjoaquindiazmoraga.png', country: 'Chile', university: 'Pontificia Universidad Católica de Chile' },
            { id: 'elias-david-alvarez-martinez', name: 'Elías Álvarez', role: 'hacker', image: '/quantum_hackaton/img/teams/team8/eliasdavidalvarezmartinez.jpg', country: 'Paraguay', university: 'Universidad Católica Nuestra Señora de la Asunción (UC)' },
        ]
    }
];
