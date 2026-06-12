import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteRedux } from '../store/Redux';
import { useZustandStore } from '../store/Zustand';
import { useAtom } from 'jotai';
import { jotaiDataAtom, deleteJotaiAtom, updateJotaiAtom } from '../store/Jotai';

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

import EditModal from './EditModal';
import AddModal from './AddModal';
import InfoModal from './InfoModal';
import DeleteModal from './DeleteModal';

export default function Todo() {
  const dispatch = useDispatch();

  const reduxData = useSelector((state: any) => state.reduxUsers?.data || state.users?.data || []);
  const { data: zustandData, deleteZustand } = useZustandStore();
  const [jotaiData] = useAtom(jotaiDataAtom);
  const [, deleteJotai] = useAtom(deleteJotaiAtom);
  const [, updateJotai] = useAtom(updateJotaiAtom);

  const [isAddOpen, setAddOpen] = useState(false);
  const [isEditOpen, setEditOpen] = useState(false);
  const [isInfoOpen, setInfoOpen] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAddress, setSelectedAddress] = useState('all');

  const combinedData = reduxData.map((reduxItem: any) => {
  const zustandItem = zustandData.find(z => z.id === reduxItem.id);
  const jotaiItem = jotaiData.find(j => j.id === reduxItem.id);
  
  return {
    id: reduxItem.id,
    name: reduxItem.name,      
    surname: reduxItem.surname,  
    age: zustandItem?.age,       
    job: zustandItem?.job,       
    address: jotaiItem?.address, 
    status: jotaiItem?.status,     
  };
});

  const selectedAddresses: string[] = Array.from(
    new Set(combinedData.map(user => user.address).filter((addr): addr is string => typeof addr === 'string' && addr.trim() !== ''))
  );

  const filteredData = combinedData.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.surname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.job.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesAddress = selectedAddress === 'all' || user.address === selectedAddress;
    return matchesSearch && matchesAddress;
  });

  const handleDelete = (user: any) => {
    setSelectedUser(user);
    setDeleteOpen(true);
  };

  const confirmDelete = () => {
    if (selectedUser) {
      dispatch(deleteRedux(selectedUser.id));
      deleteZustand(selectedUser.id);
      deleteJotai(selectedUser.id);
      setDeleteOpen(false);
      setSelectedUser(null);
    }
  };

  const handleEdit = (user: any) => {
    setSelectedUser(user);
    setEditOpen(true);
  };

  const handleInfo = (user: any) => {
    setSelectedUser(user);
    setInfoOpen(true);
  };

  const handleToggleStatus = (user: any, checked: boolean) => {
    updateJotai({ id: user.id, status: checked, address: user.address });
  };

  return (
    <div className="max-w-7xl mx-auto pt-12 px-6 pb-12">
      <div className="flex flex-col md:flex-row gap-4 mb-8 items-stretch md:items-center justify-between p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="flex flex-1 flex-col sm:flex-row gap-3 max-w-2xl items-center">
          <div className="relative flex-1 w-full">
            <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400 z-10">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
            </span>
            <Input type="text" placeholder="Search by name, job, or address..." value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-11 bg-slate-50/50 rounded-xl border-slate-200"/>
          </div>
          <Select value={selectedAddress} onValueChange={setSelectedAddress}>
            <SelectTrigger className="w-full sm:w-[180px] h-11 bg-slate-50/50 rounded-xl border-slate-200 font-medium text-slate-700">
              <SelectValue placeholder="All Addresses" />
            </SelectTrigger>
            <SelectContent className="rounded-xl shadow-lg border-slate-100">
              <SelectItem value="all">All Addresses</SelectItem>
              {selectedAddresses.map((address) => (
                <SelectItem key={address} value={address}>{address}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Button onClick={() => setAddOpen(true)}
          className="h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 font-semibold text-white hover:from-indigo-500 hover:to-violet-500 shadow-md shadow-indigo-600/10 active:scale-[0.98] transition-all gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
          Add Profile
        </Button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
        <Table>
          <TableHeader className="bg-slate-50 border-b border-slate-200">
            <TableRow className="hover:bg-transparent">
              <TableHead className="h-12 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider w-[260px]">FullName</TableHead>
              <TableHead className="h-12 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Age</TableHead>
              <TableHead className="h-12 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Job</TableHead>
              <TableHead className="h-12 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</TableHead>
              <TableHead className="h-12 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider">Address</TableHead>
              <TableHead className="h-12 px-6 text-xs font-bold text-slate-500 uppercase tracking-wider text-right pr-8">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-y divide-slate-100">
             {filteredData.map((user) => (
                <TableRow key={user.id} className="hover:bg-slate-50/60 transition-colors group">
                  <TableCell className="p-6 align-middle font-medium">
                    <div className="flex items-center gap-3.5 select-none">
                      <Checkbox
                        id={`user-${user.id}`}
                        checked={user.status}
                        onCheckedChange={(checked) => handleToggleStatus(user, !!checked)}
                        className="h-4.5 w-4.5 rounded border-slate-300 text-indigo-600 focus-visible:ring-indigo-500/30 accent-indigo-600 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600 transition-all"/>
                      <label htmlFor={`user-${user.id}`} className="text-slate-900 group-hover:text-indigo-600 transition-colors font-semibold cursor-pointer">
                        {user.name} {user.surname}
                      </label>
                    </div>
                  </TableCell>
                  <TableCell className="p-6 align-middle text-slate-600 font-medium">{user.age}</TableCell>
                  <TableCell className="p-6 align-middle text-slate-600">{user.job}</TableCell>
                  <TableCell className="p-6 align-middle">
                    <Badge className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold shadow-none tracking-normal border pointer-events-none ${user.status
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200/60 hover:bg-emerald-50'
                      : 'bg-rose-50 text-rose-700 border-rose-200/60 hover:bg-rose-50'
                      }`}>
                      
                      {user.status ? 'Active' : 'Inactive'}
                    </Badge>
                  </TableCell>
                  <TableCell className="p-6 align-middle text-slate-600 font-medium">{user.address}</TableCell>
                  <TableCell className="p-6 align-middle text-right pr-8">
                    <div className="flex items-center justify-end gap-2 opacity-90 group-hover:opacity-100 transition-opacity">
                      <Button size="sm" variant="outline" onClick={() => handleEdit(user)}
                        className="border-amber-200 bg-amber-50/50 h-9 px-3 text-xs font-semibold text-amber-700 hover:bg-amber-100/80 hover:text-amber-800 rounded-xl gap-1.5 shadow-none">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleInfo(user)}
                        className="border-blue-200 bg-blue-50/50 h-9 px-3 text-xs font-semibold text-blue-700 hover:bg-blue-100/80 hover:text-blue-800 rounded-xl gap-1.5 shadow-none">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
                        Info
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => handleDelete(user)}
                        className="bg-rose-50 h-9 px-3 text-xs font-semibold text-rose-600 hover:bg-rose-100/80 hover:text-rose-700 rounded-xl gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /><line x1="10" x2="10" y1="11" y2="17" /><line x1="14" x2="14" y1="11" y2="17" /></svg>
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      <AddModal isOpen={isAddOpen} onClose={() => setAddOpen(false)} />
      <EditModal isOpen={isEditOpen} onClose={() => setEditOpen(false)} user={selectedUser} />
      <InfoModal isOpen={isInfoOpen} onClose={() => setInfoOpen(false)} user={selectedUser} />
      <DeleteModal isOpen={isDeleteOpen} onClose={() => setDeleteOpen(false)} onConfirm={confirmDelete} user={selectedUser} />
    </div>
  );
}