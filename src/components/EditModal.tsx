import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { updateRedux } from '../store/Redux';
import { useZustandStore } from '../store/Zustand';
import { useAtom } from 'jotai';
import { updateJotaiAtom } from '../store/Jotai';

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";

interface EditModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: { id: number; name: string; surname: string; age: number; address: string; job: string; status: boolean } | null;
}

export default function EditModal({ isOpen, onClose, user }: EditModalProps) {
  const dispatch = useDispatch();
  const { updateZustand } = useZustandStore();
  const [, updateJotai] = useAtom(updateJotaiAtom);

  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [age, setAge] = useState('');
  const [address, setAddress] = useState('');
  const [job, setJob] = useState('');
  const [status, setStatus] = useState(true);

  useEffect(() => {
    if (user) {
      setName(user.name);
      setSurname(user.surname);
      setAge(String(user.age));
      setJob(user.job);
      setStatus(user.status);
      setAddress(user.address);
    }
  }, [user]);

  if (!user) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(updateRedux({ id: user.id, name, surname }));
    updateZustand({ id: user.id, age: Number(age), job });
    updateJotai({ id: user.id, status, address });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md rounded-[22px] p-6 bg-white border border-slate-100 gap-0  [&>button]:hidden">
        <div className="px-6">
          <button
            onClick={onClose}
            className="absolute top-6 right-4 w-7 h-7 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-slate-600 flex items-center justify-center font-bold text-sm transition-all shadow-sm border border-slate-200/50 outline-none">
            &times;
          </button>
        </div>
        <DialogHeader className="mb-6">
          <DialogTitle className="text-xl font-bold text-slate-800 text-left">Edit Profile</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider block mb-1">Name</label>
              <Input type="text" placeholder="Enter name" value={name} onChange={e => setName(e.target.value)} required className="h-10 rounded-xl text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider block mb-1">Surname</label>
              <Input type="text" placeholder="Enter surname" value={surname} onChange={e => setSurname(e.target.value)} required className="h-10 rounded-xl text-sm" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider block mb-1">Age</label>
              <Input type="number" placeholder="Age" value={age} onChange={e => setAge(e.target.value)} required className="h-10 rounded-xl text-sm" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider block mb-1">Job</label>
              <Input type="text" placeholder="Job" value={job} onChange={e => setJob(e.target.value)} required className="h-10 rounded-xl text-sm" />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold uppercase tracking-wider block mb-1">Address</label>
            <Input type="text" placeholder="Enter Address" value={address} onChange={e => setAddress(e.target.value)} required className="h-10 rounded-xl text-sm" />
          </div>
          <div className="flex items-center gap-2.5 pt-2">
            <Checkbox
              id="edit-status"
              checked={status}
              onCheckedChange={(checked) => setStatus(!!checked)}
              className="rounded border-slate-300 text-indigo-600 focus-visible:ring-indigo-500/20 w-4.5 h-4.5 data-[state=checked]:bg-indigo-600"/>
            <label htmlFor="edit-status" className="text-sm font-semibold text-slate-700 cursor-pointer select-none flex items-center gap-1.5">
              Profile Status:
              <Badge className={`text-xs font-bold px-2 py-0.5 rounded-md pointer-events-none shadow-none ${status ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-50' : 'bg-rose-50 text-rose-500 hover:bg-rose-50'}`}>
                {status ? 'Active' : 'Inactive'}
              </Badge>
            </label>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
            <Button type="button" variant="ghost" onClick={onClose} className="h-10 rounded-xl font-semibold text-slate-500 hover:bg-slate-50 px-5">Cancel</Button>
            <Button type="submit" className="h-10 rounded-xl font-semibold bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white shadow-md shadow-indigo-600/10 px-5">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}