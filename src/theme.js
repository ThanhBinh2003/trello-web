import { experimental_extendTheme as extendTheme } from '@mui/material/styles'
import { cyan, deepOrange, orange, teal } from '@mui/material/colors'

// Create a theme instance.
const theme = extendTheme({
  trello: {
    appBarHeight: '48px',
    boardBarHeight: '58px'
  },
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        primary: teal,
        secondary: deepOrange
      } // (Bootstrap strategy)
    },
    dark: {
      palette: {
        primary: cyan,
        secondary: orange
      } // (Bootstrap strategy)
    }
  }
})

export default theme