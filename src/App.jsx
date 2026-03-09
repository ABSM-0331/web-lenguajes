import { BrowserRouter, Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
const MainLayout = lazy(() => import("./layouts/MainLayout.jsx"));
const Home = lazy(() => import("./pages/home.jsx"));
const Clases = lazy(() => import("./pages/Clases.jsx"));
const Contacto = lazy(() => import("./pages/Contacto.jsx"));
const FinalizarPago = lazy(() => import("./pages/FinalizarPago.jsx"));
const Dashboard = lazy(() => import("./pages/Dashboard.jsx"));
const PaymentResult = lazy(() => import("./pages/PaymentResult.jsx"));
const DashboardLayout = lazy(() => import("./layouts/DashboardLayout.jsx"));
const DashboardAdmin = lazy(() => import("./pages/DashboardAdmin.jsx"));
const InicioSesion = lazy(() => import("./pages/IniciarSesion.jsx"));
const Registro = lazy(() => import("./pages/Registro.jsx"));
const NotFound = lazy(() => import("./pages/404.jsx"));
import "./index.css";
import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
    return (
        <BrowserRouter>
            <Suspense
                fallback={
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            height: "100vh",
                            fontSize: "1.2rem",
                            color: "#4c809a",
                        }}
                    >
                        <div className="loader"></div>
                    </div>
                }
            >
                <Routes>
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<Home />} />
                        <Route path="clases" element={<Clases />} />
                        <Route path="contacto" element={<Contacto />} />
                    </Route>
                    <Route path="/finalizar-pago" element={<FinalizarPago />} />
                    <Route path="/dashboard" element={<DashboardLayout />}>
                        <Route
                            index
                            element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            }
                        />
                        <Route
                            path="administrador"
                            element={
                                <ProtectedRoute
                                    allowedRoles={["administrador"]}
                                >
                                    <DashboardAdmin />
                                </ProtectedRoute>
                            }
                        />
                    </Route>
                    <Route path="/payment-result" element={<PaymentResult />} />
                    <Route path="/iniciar-sesion" element={<InicioSesion />} />
                    <Route path="/registro" element={<Registro />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Suspense>
            <ToastContainer
                position="top-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={true}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </BrowserRouter>
    );
}

export default App;
