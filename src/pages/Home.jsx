import { FaPlusCircle, FaChartBar } from "react-icons/fa";
import { Vote } from "lucide-react";
import { HeaderTitle } from "../components/HeaderTitle";
import { FeatureCard } from "../components/FeatureCard";

export const Home = () => {
    return (
        <div className="flex justify-center items-center min-h-screen bg-gradient-to-b from-blue-100 to-gray-100">
            <div className="flex flex-col items-center p-10 bg-white shadow-2xl rounded-3xl max-w-3xl w-full">
                
                {/* Título */}
                <HeaderTitle icon={Vote} title="Pollify" />

                <p className="text-gray-600 mb-10 text-center max-w-lg leading-relaxed">
                    Create custom surveys, collect responses, and analyze results with interactive charts.
                </p>
                
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Tarjeta: Crear Encuesta */}
                    <FeatureCard
                        icon={FaPlusCircle}
                        title="Crear encuesta"
                        description="Design custom surveys with multiple question types and response options."
                        buttonText="Create Now"
                        buttonColor="bg-blue-600"
                    />

                    {/* Tarjeta: Ver Resultados */}
                    <FeatureCard
                        icon={FaChartBar}
                        title="Ver resultados"
                        description="Analyze survey responses with interactive charts and insights."
                        buttonText="View Now"
                        buttonColor="bg-gray-800"
                    />
                </div>
            </div>
        </div>
    );
};

