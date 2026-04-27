import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  CheckCircle, 
  FileText, 
  Printer, 
  Send, 
  User, 
  Hash, 
  ArrowRight, 
  Loader2, 
  ChevronRight,
  Building2,
  User2,
  Receipt,
  Calendar,
  DollarSign
} from 'lucide-react';
import { FiscalReceiptType, FiscalReceiptData, OrderItem } from '../types';
import { cn } from '../lib/utils';

interface FiscalReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (data?: FiscalReceiptData) => void;
  total: number;
  items: OrderItem[];
}

type Step = 'confirm' | 'type' | 'data' | 'generating' | 'final';

export const FiscalReceiptModal: React.FC<FiscalReceiptModalProps> = ({
  isOpen,
  onClose,
  onComplete,
  total,
  items
}) => {
  const [step, setStep] = useState<Step>('confirm');
  const [receiptType, setReceiptType] = useState<FiscalReceiptType | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [rnc, setRnc] = useState('');
  const [generatedNcf, setGeneratedNcf] = useState('');
  const [errors, setErrors] = useState<{ name?: string; rnc?: string }>({});
  const [showSuggestions, setShowSuggestions] = useState(false);

  const MOCK_CUSTOMERS = [
    { name: 'Juan Pérez', rnc: '00112345678' },
    { name: 'Empresa Dominicana S.A.', rnc: '101001234' },
    { name: 'María Rodríguez', rnc: '40298765432' },
    { name: 'Tecnología Avanzada SRL', rnc: '130998877' },
  ];

  const filteredCustomers = MOCK_CUSTOMERS.filter(c => 
    c.name.toLowerCase().includes(customerName.toLowerCase()) || 
    c.rnc.includes(rnc)
  );

  const generateNcf = (type: FiscalReceiptType) => {
    const prefix = type === 'credito-fiscal' ? 'B01' : 'B02';
    const randomNum = Math.floor(10000000 + Math.random() * 90000000);
    return `${prefix}${randomNum}`;
  };

  const handleNextStep = () => {
    if (step === 'confirm') setStep('type');
    else if (step === 'type') setStep('data');
    else if (step === 'data') {
      if (validateData()) {
        setStep('generating');
      }
    }
  };

  const validateData = () => {
    const newErrors: { name?: string; rnc?: string } = {};
    if (!customerName.trim()) newErrors.name = 'Nombre o razón social es requerido';
    if (!rnc.trim()) newErrors.rnc = 'RNC o Cédula es requerido';
    else if (rnc.trim().length < 9) newErrors.rnc = 'Formato inválido';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen]);

  useEffect(() => {
    if (step === 'generating') {
      const timer = setTimeout(() => {
        setGeneratedNcf(generateNcf(receiptType!));
        setStep('final');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step, receiptType]);

  const reset = () => {
    setStep('confirm');
    setReceiptType(null);
    setCustomerName('');
    setRnc('');
    setGeneratedNcf('');
    setErrors({});
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative bg-[#0f172a] border border-slate-800 w-full max-w-lg rounded-[40px] shadow-2xl overflow-hidden flex flex-col"
      >
        <div className="p-8 flex-1">
          <AnimatePresence mode="wait">
            {step === 'confirm' && (
              <motion.div
                key="confirm"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center py-6"
              >
                <div className="w-20 h-20 bg-orange-500/10 rounded-[32px] flex items-center justify-center mx-auto mb-8 text-orange-500">
                  <Receipt size={40} />
                </div>
                <h3 className="text-3xl font-black text-white mb-4 tracking-tight">¿Desea comprobante fiscal?</h3>
                <p className="text-slate-400 mb-10">Seleccione una opción para continuar con el proceso de cobro.</p>
                
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => onComplete()}
                    className="py-5 bg-slate-800 hover:bg-slate-700 text-white rounded-3xl font-bold transition-all text-lg"
                  >
                    No, gracias
                  </button>
                  <button 
                    onClick={() => setStep('type')}
                    className="py-5 bg-orange-500 hover:bg-orange-600 text-white rounded-3xl font-bold shadow-lg shadow-orange-500/20 transition-all text-lg flex items-center justify-center gap-2"
                  >
                    Sí, por favor
                    <ChevronRight size={20} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'type' && (
              <motion.div
                key="type"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-2xl font-bold text-white mb-2">Tipo de Comprobante</h3>
                <p className="text-slate-400 mb-8">Seleccione el tipo de factura que desea generar.</p>
                
                <div className="space-y-4">
                  <button 
                    onClick={() => {
                      setReceiptType('consumidor-final');
                      setStep('data');
                    }}
                    className="w-full flex items-center gap-6 p-6 bg-slate-800/40 border border-slate-700/50 rounded-[32px] hover:bg-slate-800 hover:border-orange-500/50 transition-all group text-left"
                  >
                    <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-all">
                      <User2 size={32} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">Consumidor Final</h4>
                      <p className="text-slate-500 text-sm">Factura para uso personal (B02)</p>
                    </div>
                  </button>

                  <button 
                    onClick={() => {
                      setReceiptType('credito-fiscal');
                      setStep('data');
                    }}
                    className="w-full flex items-center gap-6 p-6 bg-slate-800/40 border border-slate-700/50 rounded-[32px] hover:bg-slate-800 hover:border-orange-500/50 transition-all group text-left"
                  >
                    <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                      <Building2 size={32} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-1">Crédito Fiscal</h4>
                      <p className="text-slate-500 text-sm">Factura con valor fiscal para empresas (B01)</p>
                    </div>
                  </button>
                </div>
                
                <button 
                  onClick={() => setStep('confirm')}
                  className="mt-8 text-slate-500 hover:text-white font-bold flex items-center gap-2 transition-all mx-auto"
                >
                  Regresar
                </button>
              </motion.div>
            )}

            {step === 'data' && (
              <motion.div
                key="data"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="text-2xl font-bold text-white mb-2">Datos del Cliente</h3>
                <p className="text-slate-400 mb-8">Complete la información para el comprobante.</p>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nombre o Razón Social</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                      <input 
                        type="text" 
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          setShowSuggestions(true);
                        }}
                        onFocus={() => setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                        placeholder="Ej. Juan Pérez o Empresa S.A."
                        className={cn(
                          "w-full bg-slate-900/50 border rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none transition-all",
                          errors.name ? "border-red-500/50 focus:ring-2 focus:ring-red-500/20" : "border-slate-700 focus:ring-2 focus:ring-orange-500/20"
                        )}
                      />
                      
                      {/* Autocomplete Suggestions */}
                      <AnimatePresence>
                        {showSuggestions && customerName.length > 1 && filteredCustomers.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute left-0 right-0 top-full mt-2 bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl z-10 overflow-hidden"
                          >
                            {filteredCustomers.map((c, i) => (
                              <button
                                key={i}
                                onClick={() => {
                                  setCustomerName(c.name);
                                  setRnc(c.rnc);
                                  setShowSuggestions(false);
                                }}
                                className="w-full flex flex-col items-start p-4 hover:bg-slate-700 transition-colors border-b border-slate-700 last:border-0"
                              >
                                <span className="text-white font-bold text-sm">{c.name}</span>
                                <span className="text-slate-400 text-xs">RNC: {c.rnc}</span>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    {errors.name && <p className="text-red-500 text-[10px] font-bold mt-1 ml-1">{errors.name}</p>}
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">RNC / Cédula</label>
                    <div className="relative">
                      <Hash className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                      <input 
                        type="text" 
                        value={rnc}
                        onChange={(e) => setRnc(e.target.value.replace(/\D/g, ''))}
                        placeholder="Ej. 101000000"
                        className={cn(
                          "w-full bg-slate-900/50 border rounded-2xl pl-12 pr-4 py-4 text-white focus:outline-none transition-all",
                          errors.rnc ? "border-red-500/50 focus:ring-2 focus:ring-red-500/20" : "border-slate-700 focus:ring-2 focus:ring-orange-500/20"
                        )}
                      />
                    </div>
                    {errors.rnc && <p className="text-red-500 text-[10px] font-bold mt-1 ml-1">{errors.rnc}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-10">
                  <button 
                    onClick={() => setStep('type')}
                    className="py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold transition-all"
                  >
                    Atrás
                  </button>
                  <button 
                    onClick={handleNextStep}
                    className="py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-bold shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    Generar NCF
                    <ArrowRight size={20} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 'generating' && (
              <motion.div
                key="generating"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="relative w-24 h-24 mx-auto mb-8">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-4 border-orange-500/20 border-t-orange-500 rounded-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-orange-500">
                    <Loader2 size={40} className="animate-spin" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Generando comprobante...</h3>
                <p className="text-slate-400">Esto tomará solo un segundo.</p>
              </motion.div>
            )}

            {step === 'final' && (
              <motion.div
                key="final"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col"
              >
                <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-[32px] p-6 mb-8 text-center">
                  <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                    <CheckCircle size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">¡NCF Generado con éxito!</h3>
                  <p className="text-emerald-500/80 text-sm font-bold uppercase tracking-widest">{generatedNcf}</p>
                </div>

                <div className="bg-slate-900/50 border border-slate-800 rounded-[32px] p-8 mb-8 space-y-6">
                  <div className="flex justify-between items-start border-b border-slate-800 pb-4">
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Cliente</p>
                      <h4 className="text-white font-bold">{customerName}</h4>
                      <p className="text-slate-400 text-xs">RNC: {rnc}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Fecha</p>
                      <p className="text-white font-bold text-sm">{new Date().toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Resumen</p>
                    {items.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex justify-between text-sm">
                        <span className="text-slate-400">{item.quantity}x {item.product.name}</span>
                        <span className="text-white font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                    {items.length > 3 && (
                      <p className="text-slate-600 text-xs italic">... y {items.length - 3} productos más</p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                    <span className="text-white font-bold text-lg">Total Facturado</span>
                    <span className="text-orange-500 font-black text-2xl">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => {
                      onComplete({
                        type: receiptType!,
                        customerName,
                        rnc,
                        ncf: generatedNcf,
                        total,
                        date: new Date()
                      });
                      reset();
                    }}
                    className="py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <Printer size={20} />
                    Imprimir
                  </button>
                  <button 
                    onClick={() => {
                      onComplete({
                        type: receiptType!,
                        customerName,
                        rnc,
                        ncf: generatedNcf,
                        total,
                        date: new Date()
                      });
                      reset();
                    }}
                    className="py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-2xl font-bold shadow-lg shadow-orange-500/20 transition-all flex items-center justify-center gap-2"
                  >
                    Finalizar
                    <CheckCircle size={20} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
