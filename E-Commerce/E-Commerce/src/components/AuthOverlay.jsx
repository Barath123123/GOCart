import LoginModal from "./LoginModal";
import RegisterModal from "./RegisterModal";

const AuthOverlay = ({ show, setShow, type }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      {type === "login" ? (
        <LoginModal setShow={setShow} />
      ) : (
        <RegisterModal setShow={setShow} />
      )}
    </div>
  );
};

export default AuthOverlay;
