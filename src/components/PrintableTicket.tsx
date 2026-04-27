import React from 'react';
import { OrderItem, FiscalReceiptData } from '../types';

interface PrintableTicketProps {
  items: OrderItem[];
  total: number;
  fiscalData?: FiscalReceiptData | null;
  notes?: string;
}

export const PrintableTicket: React.FC<PrintableTicketProps> = ({
  items,
  total,
  fiscalData,
  notes
}) => {
  const subtotal = total / 1.1;
  const tax = total - subtotal;

  return (
    <div id="printable-ticket" className="hidden print:block text-black bg-white p-4 font-mono text-[10px] leading-tight">
      <div className="text-center mb-4">
        <h2 className="text-lg font-bold uppercase">RESTAURANTE MODERNO</h2>
        <p>Av. Principal #123, Santo Domingo</p>
        <p>RNC: 101-00000-0</p>
        <p>Tel: (809) 555-0123</p>
      </div>

      <div className="border-t border-b border-black border-dashed py-2 mb-4">
        <div className="flex justify-between">
          <span>FECHA:</span>
          <span>{new Date().toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span>FACTURA:</span>
          <span>#INV-{Math.floor(Math.random() * 1000000)}</span>
        </div>
        {fiscalData && (
          <>
            <div className="flex justify-between font-bold">
              <span>NCF:</span>
              <span>{fiscalData.ncf}</span>
            </div>
            <div className="flex justify-between">
              <span>CLIENTE:</span>
              <span>{fiscalData.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span>RNC/CED:</span>
              <span>{fiscalData.rnc}</span>
            </div>
          </>
        )}
      </div>

      <div className="mb-4">
        <div className="flex justify-between font-bold border-b border-black border-dashed pb-1 mb-1">
          <span className="w-1/2">PRODUCTO</span>
          <span className="w-1/6 text-center">CANT</span>
          <span className="w-1/3 text-right">TOTAL</span>
        </div>
        {items.map((item, idx) => (
          <div key={idx} className="flex justify-between mb-1">
            <span className="w-1/2 truncate">{item.product.name}</span>
            <span className="w-1/6 text-center">{item.quantity}</span>
            <span className="w-1/3 text-right">${(item.product.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-black border-dashed pt-2 space-y-1">
        <div className="flex justify-between">
          <span>SUBTOTAL:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>ITBIS (18%):</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg font-bold border-t border-black border-dashed pt-1">
          <span>TOTAL:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      {notes && (
        <div className="mt-4 text-[8px] italic">
          <p>NOTAS: {notes}</p>
        </div>
      )}

      <div className="text-center mt-8 pt-4 border-t border-black border-dashed">
        <p className="font-bold">¡GRACIAS POR SU VISITA!</p>
        <p>Vuelva pronto</p>
      </div>
    </div>
  );
};
