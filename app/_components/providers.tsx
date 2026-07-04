import { ReactNode } from "react";
import { ThemeProvider } from "../../components/glass";

interface Props {
  children: ReactNode;
}

const Providers = ({ children }: Props) => {
  return (
    <>
      <ThemeProvider>{children}</ThemeProvider>
    </>
  );
};

export default Providers;
