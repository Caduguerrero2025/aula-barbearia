/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue"
  ],
  theme: {
    extend: {
      colors: {
        // Cores principais da barbearia
        primary: {
          50: '#fefdf8',   // Dourado muito claro
          100: '#fdf9e8',  // Dourado claro
          200: '#faf0c4',  // Dourado suave
          300: '#f6e396',  // Dourado médio
          400: '#f0d056',  // Dourado vivo
          500: '#e6b800',  // Dourado principal
          600: '#cc9f00',  // Dourado escuro
          700: '#a87c00',  // Dourado mais escuro
          800: '#8a6400',  // Dourado bronze
          900: '#735200',  // Dourado muito escuro
          950: '#4d3600',  // Dourado profundo
        },
        
        // Cores secundárias - tons de marrom
        secondary: {
          50: '#f7f4f1',   // Bege muito claro
          100: '#ede6db',  // Bege claro
          200: '#dacab7',  // Bege médio
          300: '#c4a889',  // Marrom claro
          400: '#a6825a',  // Marrom médio
          500: '#8b6914',  // Marrom principal
          600: '#6d4c0f',  // Marrom escuro
          700: '#5a3e0c',  // Marrom chocolate
          800: '#4a320a',  // Marrom café
          900: '#3d2a08',  // Marrom espresso
          950: '#2a1d06',  // Marrom muito escuro
        },

        // Cores neutras - pretos, cinzas e brancos
        neutral: {
          50: '#fafafa',   // Branco gelo
          100: '#f5f5f5',  // Branco off
          200: '#e5e5e5',  // Cinza muito claro
          300: '#d4d4d4',  // Cinza claro
          400: '#a3a3a3',  // Cinza médio
          500: '#737373',  // Cinza
          600: '#525252',  // Cinza escuro
          700: '#404040',  // Cinza carvão
          800: '#262626',  // Preto acinzentado
          900: '#171717',  // Preto suave
          950: '#0a0a0a',  // Preto profundo
        },

        // Cores semânticas para a barbearia
        barbershop: {
          // Cores de sucesso (agendamento, corte finalizado)
          success: {
            light: '#10b981',   // Verde sucesso claro
            DEFAULT: '#059669', // Verde sucesso
            dark: '#047857',    // Verde sucesso escuro
          },
          
          // Cores de atenção (horário próximo, espera)
          warning: {
            light: '#f59e0b',   // Amarelo atenção claro  
            DEFAULT: '#d97706', // Amarelo atenção
            dark: '#b45309',    // Amarelo atenção escuro
          },
          
          // Cores de erro (cancelamento, problema)
          danger: {
            light: '#ef4444',   // Vermelho erro claro
            DEFAULT: '#dc2626', // Vermelho erro
            dark: '#b91c1c',    // Vermelho erro escuro
          },
          
          // Cores informativas (dicas, informações)
          info: {
            light: '#3b82f6',   // Azul info claro
            DEFAULT: '#2563eb', // Azul info
            dark: '#1d4ed8',    // Azul info escuro
          },
        },

        // Cores específicas da identidade da barbearia
        brand: {
          leather: '#8b4513',     // Couro
          brass: '#b87333',       // Bronze/Latão
          charcoal: '#36454f',    // Carvão
          cream: '#f5f5dc',       // Creme
          mahogany: '#c04000',    // Mogno
          onyx: '#353839',        // Ônix
        }
      },
      
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      },
      
      boxShadow: {
        'barbershop': '0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'elegant': '0 20px 40px -12px rgba(0, 0, 0, 0.25)',
        'golden': '0 10px 25px -3px rgba(230, 184, 0, 0.3), 0 4px 6px -2px rgba(230, 184, 0, 0.1)',
      }
    },
  },
  plugins: [],
}