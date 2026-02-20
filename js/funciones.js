const inst = Vue.createApp({

    created(){
        this.cargarPersonajes();
    },

    data(){
        return{

            personajes: [],
            personajeSeleccionado: {},

            
            busquedaNombre: '',
            filtroGenero: '',

            
            mostrarModal: false
        }
    },

    computed:{

        
        personajesFiltrados(){
            return this.personajes.filter(personaje => {

                const coincideNombre = personaje.name
                    .toLowerCase()
                    .includes(this.busquedaNombre.toLowerCase());

                const coincideGenero =
                    this.filtroGenero === '' ||
                    personaje.gender === this.filtroGenero;

                return coincideNombre && coincideGenero;
            });
        },

        
        porcentaje(){
            if(this.personajes.length === 0) return 0;

            return Math.round(
                (this.personajesFiltrados.length /
                 this.personajes.length) * 100
            );
        }

    },

    methods:{

        cargarPersonajes(){

            const datosGuardados =
                localStorage.getItem("simpsons");

            if(datosGuardados){
                this.personajes =
                    JSON.parse(datosGuardados);
                return;
            }

            axios.get("https://thesimpsonsapi.com/api/characters")
            .then(respuesta =>{

                this.personajes =
                    respuesta.data.results;

                localStorage.setItem(
                    "simpsons",
                    JSON.stringify(this.personajes)
                );

            })
            .catch(error =>{
                console.error("Error:", error);
            });

        },

        limpiarFiltros(){
            this.busquedaNombre = '';
            this.filtroGenero = '';
        },

        verMas(personaje){
            this.personajeSeleccionado = personaje;
            this.mostrarModal = true;
        },

        cerrarModal(){
            this.mostrarModal = false;
        }

    }

});

inst.mount("#contenedor");