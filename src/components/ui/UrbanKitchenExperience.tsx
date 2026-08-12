"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Utensils, Flame, Clock, Wine, Sparkles, Check, ChevronRight } from "lucide-react";

interface Dish {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  station: string;
  pairing: string;
  prepTime: string;
}

const DISHES: Dish[] = [
  {
    id: "1",
    name: "Duck Confit & Cherry Glaze",
    price: "$68.00",
    description: "A gourmet symphony of crispy duck leg, dark cherry reduction, velvety parsnip purée, and delicate micro-garnishes.",
    image: "/images/urban_kitchen_hero.png",
    station: "Station 4 // Plating & Glazing",
    pairing: "Châteauneuf-du-Pape 2019 (France)",
    prepTime: "18 mins"
  },
  {
    id: "2",
    name: "Wagyu Beef Filet Mignon",
    price: "$95.00",
    description: "A5 Japanese Wagyu filet with truffle bone marrow jus, smoked chanterelle mushrooms, and gold leaf butter.",
    image: "/images/urban_kitchen_detail1.png",
    station: "Station 1 // Woodfire Grill",
    pairing: "Caymus Cabernet Sauvignon 2020 (Napa Valley)",
    prepTime: "22 mins"
  },
  {
    id: "3",
    name: "Artisanal Scallop Crudo",
    price: "$54.00",
    description: "Hokkaido sea scallops thinly sliced with yuzu kosho, chili oil, radish ribbons, and finger lime caviar.",
    image: "/images/urban_kitchen_detail2.png",
    station: "Station 2 // Raw & Cold Bar",
    pairing: "Sancerre Pascal Jolivet 2022 (Loire Valley)",
    prepTime: "12 mins"
  }
];

export function UrbanKitchenExperience() {
  const [selectedDish, setSelectedDish] = useState<Dish>(DISHES[0]);
  const [wineSelected, setWineSelected] = useState(true);
  const [orderStatus, setOrderStatus] = useState<"idle" | "sending" | "confirmed">("idle");
  const [quantity, setQuantity] = useState(1);

  const handleOrder = () => {
    setOrderStatus("sending");
    setTimeout(() => {
      setOrderStatus("confirmed");
      setTimeout(() => setOrderStatus("idle"), 4000);
    }, 1500);
  };

  return (
    <div className="w-full bg-cards border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_80px_rgba(245,158,11,0.1)] relative group">
      
      {/* Top Header */}
      <div className="bg-black/90 border-b border-white/10 px-6 py-4 flex flex-wrap justify-between items-center gap-4 relative z-10 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-amber-500 animate-pulse"></div>
          <span className="font-sans text-xs tracking-widest text-white uppercase font-bold flex items-center gap-2">
            <Utensils className="w-4 h-4 text-amber-500" />
            URBAN KITCHEN // CHEF&apos;S TABLE EXPERIENCE
          </span>
        </div>

        <div className="flex items-center gap-6 text-[10px] font-sans text-secondary uppercase tracking-widest">
          <div className="flex items-center gap-1.5">
            <Flame className="w-3 h-3 text-amber-500" />
            <span>Kitchen Status: Active</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-emerald-400" />
            <span>Avg Ticket: {selectedDish.prepTime}</span>
          </div>
        </div>
      </div>

      {/* Main Interactive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
        
        {/* Left Side: Dish Selector */}
        <div className="lg:col-span-5 bg-gradient-to-b from-black/90 via-black/70 to-black/90 border-b lg:border-b-0 lg:border-r border-white/10 p-6 flex flex-col justify-between">
          <div>
            <p className="font-sans text-[10px] uppercase tracking-widest text-amber-500 font-semibold mb-4 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5" /> ARTISANAL MENU COLLECTION
            </p>

            <div className="space-y-3">
              {DISHES.map((dish) => {
                const isSelected = selectedDish.id === dish.id;
                return (
                  <button
                    key={dish.id}
                    onClick={() => setSelectedDish(dish)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                      isSelected
                        ? "bg-amber-500/10 border-amber-500/50 text-white shadow-[0_0_30px_rgba(245,158,11,0.15)]"
                        : "bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <div>
                      <h4 className="font-display text-lg font-bold uppercase group-hover:text-amber-400 transition-colors">
                        {dish.name}
                      </h4>
                      <p className="font-sans text-xs text-amber-500 font-semibold mt-0.5">
                        {dish.price}
                      </p>
                    </div>
                    <ChevronRight className={`w-5 h-5 transition-transform ${isSelected ? "translate-x-1 text-amber-400" : "text-white/20"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Kitchen Telemetry Box */}
          <div className="mt-8 bg-black/60 border border-white/10 p-4 rounded-2xl backdrop-blur-md font-sans text-xs space-y-2">
            <div className="flex justify-between items-center text-white/50 text-[10px] uppercase tracking-widest border-b border-white/10 pb-2">
              <span>{"// KITCHEN_TELEMETRY"}</span>
              <span className="text-emerald-400 font-bold">ONLINE</span>
            </div>
            <div className="flex justify-between text-secondary">
              <span>Assigned Station:</span>
              <span className="text-white font-medium">{selectedDish.station}</span>
            </div>
            <div className="flex justify-between text-secondary">
              <span>Est. Preparation:</span>
              <span className="text-amber-400 font-bold">{selectedDish.prepTime}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Dish Customizer & Order Simulation */}
        <div className="lg:col-span-7 bg-black/40 p-8 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="font-sans text-xs tracking-widest text-amber-500 uppercase font-bold">Featured Dish</span>
                <h3 className="font-display text-3xl font-bold uppercase text-white mt-1">{selectedDish.name}</h3>
              </div>
              <span className="font-display text-3xl font-bold text-amber-400">{selectedDish.price}</span>
            </div>

            <p className="font-sans text-secondary text-sm leading-relaxed mb-8">
              {selectedDish.description}
            </p>

            {/* Sommelier Pairing Option */}
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl mb-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <Wine className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-sans text-xs font-bold text-white uppercase tracking-wider">Sommelier Wine Pairing</h5>
                  <p className="font-sans text-xs text-secondary mt-0.5">{selectedDish.pairing}</p>
                </div>
              </div>
              <button 
                onClick={() => setWineSelected(!wineSelected)}
                className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors ${
                  wineSelected ? "bg-amber-500 border-amber-500 text-black" : "border-white/20"
                }`}
              >
                {wineSelected && <Check className="w-4 h-4 stroke-[3]" />}
              </button>
            </div>
          </div>

          {/* Quantity & Order CTA */}
          <div className="space-y-4 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between gap-4">
              {/* Quantity Counter */}
              <div className="flex items-center bg-white/5 border border-white/10 rounded-2xl p-1 font-sans">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 hover:bg-white/10 rounded-xl text-white font-bold text-lg transition-colors"
                >
                  -
                </button>
                <span className="w-12 text-center text-white font-bold text-sm">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 hover:bg-white/10 rounded-xl text-white font-bold text-lg transition-colors"
                >
                  +
                </button>
              </div>

              {/* Order Simulation CTA */}
              <button
                onClick={handleOrder}
                disabled={orderStatus !== "idle"}
                className="flex-1 bg-amber-500 hover:bg-amber-400 text-black font-sans font-bold text-sm uppercase tracking-wider py-4 rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_30px_rgba(245,158,11,0.3)] disabled:opacity-50"
              >
                {orderStatus === "idle" && "Reserve Chef's Table Order"}
                {orderStatus === "sending" && "Transmitting Ticket to Kitchen..."}
                {orderStatus === "confirmed" && "Order Ticket Confirmed ✓"}
              </button>
            </div>

            <AnimatePresence>
              {orderStatus === "confirmed" && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl text-emerald-400 text-xs font-sans text-center flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4" /> Order ticket transmitted to Station. Preparation underway!
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

      </div>

    </div>
  );
}
