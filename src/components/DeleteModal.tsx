import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface DeleteModalProps {
  isOpen: boolean,
  onClose: () => void,
  onConfirm: () => void,
  user?: any,
}

export default function DeleteModal({ isOpen, onClose, onConfirm, user }: DeleteModalProps) {
  if (!user) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md rounded-2xl p-0 overflow-hidden border-0 shadow-2xl [&>button]:hidden">
        <div className="px-6">
          <button
            onClick={onClose}
            className="absolute top-6 right-4 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-slate-600 flex items-center justify-center font-bold text-sm transition-all shadow-sm border border-slate-200/50 outline-none">
            &times;
          </button>
        </div>
        <div className="p-6">
          <DialogHeader className="mb-4 -mt-4">
            <DialogTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="flex items-center justify-center w-10 h-10 rounded-full bg-rose-100 text-rose-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
              </span>
              Delete User
            </DialogTitle>
            <DialogDescription className="text-slate-600 mt-2">
              Are you sure you want to delete <span className="font-semibold text-slate-900">{user.name} {user.surname}</span>? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-3 mt-6">
            <Button variant="outline" onClick={onClose} className="rounded-xl border-slate-200 hover:bg-slate-50 font-semibold text-slate-700 w-full sm:w-auto">
              Close
            </Button>
            <Button variant="destructive" onClick={onConfirm} className="rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold shadow-md shadow-rose-600/20 w-full sm:w-auto">
              Delete
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
