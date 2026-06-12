import React from 'react';
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: { id: number; name: string; surname: string; age: number; address: string; job: string; status: boolean } | null;
}

export default function InfoModal({ isOpen, onClose, user }: InfoModalProps) {
  if (!user) return null;
  const initials = `${user.name?.[0]}${user.surname?.[0]}`.toUpperCase();

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[380px] rounded-[32px] overflow-hidden bg-white border border-slate-100 p-0 gap-0 shadow-[0_20px_50px_rgba(20,184,166,0.06)] [&>button]:hidden">
        <DialogTitle className="sr-only">
          {user.name} {user.surname}
        </DialogTitle>
        <div className="h-24 relative px-6 pt-5">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-slate-600 flex items-center justify-center font-bold text-sm transition-all shadow-sm border border-slate-200/50 outline-none">
            &times;
          </button>
        </div>
        <div className="px-6 pb-7 relative flex flex-col items-center -mt-11">
          <h3 className="text-2xl font-bold text-slate-900 tracking-tight text-center">
            {user.name} {user.surname}
          </h3>
          <div className="grid grid-cols-2 gap-3 w-full mt-6">
            <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-xl flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Status</span>
              <Badge className={`inline-flex items-center self-start rounded-lg px-2 py-0.5 text-xs font-bold border shadow-none pointer-events-none transition-all ${user.status
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200/40 hover:bg-emerald-50'
                  : 'bg-rose-50 text-rose-700 border-rose-200/40 hover:bg-rose-50'}`}>
                {user.status ? 'Active' : 'Inactive'}
              </Badge>
            </div>
            <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-xl flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Age</span>
              <span className="text-sm font-bold text-slate-800">
                {`${user.age} years`}
              </span>
            </div>
            <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-xl flex flex-col gap-1.5 overflow-hidden">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Location</span>
              <span className="text-sm font-bold text-slate-800 truncate" title={user.address}>
                {user.address}
              </span>
            </div>
            <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-xl flex flex-col gap-1.5 overflow-hidden">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Job</span>
              <span className="text-sm font-bold text-slate-800 truncate" title={user.job}>
                {user.job}
              </span>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            className="w-full mt-6 py-5 rounded-xl font-semibold text-sm shadow-sm bg-slate-100 hover:bg-slate-200 active:scale-[0.99] transition-all">
            Close Profile
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}