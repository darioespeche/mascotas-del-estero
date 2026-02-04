import React from "react";
import { MapPin, Clock, Phone, ExternalLink } from "lucide-react";
import { STORE_INFO } from "../constants";
import { generateWhatsAppLink } from "../utils/format";

export const Contact: React.FC = () => {
  return (
    <div className="pb-24 px-4 pt-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">
        Contacto & Ubicación
      </h1>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <div className="bg-primary h-24 flex items-center justify-center">
          <MapPin className="text-white w-10 h-10" />
        </div>
        <div className="p-6">
          <h3 className="font-bold text-lg mb-4 text-center">
            Mascotas del Estero
          </h3>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-gray-100 p-2 rounded-full">
                <MapPin className="text-gray-600" size={20} />
              </div>
              <div>
                <p className="font-medium text-gray-900">Dirección</p>
                <p className="text-gray-500 text-sm">{STORE_INFO.address}</p>
                <a
                  href={STORE_INFO.locationLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-primary text-xs font-bold mt-1 inline-flex items-center gap-1"
                >
                  Ver en Mapa <ExternalLink size={10} />
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gray-100 p-2 rounded-full">
                <Clock className="text-gray-600" size={20} />
              </div>
              <div>
                <p className="font-medium text-gray-900">
                  Horarios de Atención
                </p>
                <p className="text-gray-500 text-sm">{STORE_INFO.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-gray-100 p-2 rounded-full">
                <Phone className="text-gray-600" size={20} />
              </div>
              <div>
                <p className="font-medium text-gray-900">Teléfono</p>
                <p className="text-gray-500 text-sm">+{STORE_INFO.phone}</p>
              </div>
            </div>
          </div>

          <a
            href={generateWhatsAppLink(
              STORE_INFO.phone,
              "Hola, tengo una consulta general."
            )}
            target="_blank"
            rel="noreferrer"
            className="mt-8 block w-full bg-green-500 text-white text-center font-bold py-3 rounded-xl shadow-md hover:bg-green-600 transition-colors"
          >
            Abrir Chat de WhatsApp
          </a>
        </div>
      </div>

      <div className="text-center text-gray-400 text-sm p-4">
        <p>Santiago del Estero, Argentina.</p>
      </div>
    </div>
  );
};
