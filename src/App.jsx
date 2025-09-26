
import { ThemeProvider, CssBaseline } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import Routes from "./routes/Routes";
import theme from "./theme/theme"; 

const App = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <RouterProvider router={Routes} />
    </ThemeProvider>
  );
};

export default App;
