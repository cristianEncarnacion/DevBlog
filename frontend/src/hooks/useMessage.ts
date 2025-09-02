import Swal from "sweetalert2";

const useMessage = () => {
  const showSuccess = (title: string, text?: string) => {
   return Swal.fire({
      icon: 'success',
      title,
      text,
      confirmButtonColor: '#2563eb',
      
    });
  };

  const showError = (title: string, text?: string) => {
  return  Swal.fire({
      icon: 'error',
      title,
      text,
      confirmButtonColor: '#dc2626',
    });
  };

  const showInfo = (title: string, text?: string) => {
    Swal.fire({
      icon: 'info',
      title,
      text,
      confirmButtonColor: '#2563eb',
    });
  };

  return { showSuccess, showError, showInfo };
};

export default useMessage;


