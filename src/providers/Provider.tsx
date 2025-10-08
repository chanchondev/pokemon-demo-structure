import React from "react";
import TanstackQueryProvider from "./TanstackQueryProvider";
import NiceModal from "@ebay/nice-modal-react";

type Props = {
  children?: React.ReactNode;
};

const Provider = (props: Props) => {
  return (
    <TanstackQueryProvider>
      <NiceModal.Provider>{props.children}</NiceModal.Provider>
    </TanstackQueryProvider>
  );
};

export default Provider;
