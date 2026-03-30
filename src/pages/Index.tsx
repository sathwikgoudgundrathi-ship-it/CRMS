import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Campus Resource Management</h1>
        <Link to="/" className="text-primary underline">Go to Login</Link>
      </div>
    </div>
  );
};

export default Index;
