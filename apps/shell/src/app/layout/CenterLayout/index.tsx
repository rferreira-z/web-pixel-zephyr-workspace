import TopMenu from "../../components/Menu/TopMenu";

const CenterLayout: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  return (
    <div className="bg-bottom min-h-screen h-full w-full flex justify-center bg-no-repeat pb-16">
      <div className="w-full max-w-5xl flex flex-col m-auto justify-between">
        <TopMenu />

        <div>{children}</div>
      </div>
    </div>
  );
};

export default CenterLayout;
