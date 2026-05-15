import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { X } from 'lucide-react'; // Lucide 0.487.0

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function ServiceDrawer({ isOpen, onClose, title, children }: DrawerProps) {
  return (
    <Transition.Root show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-50" onClose={onClose}>
        {/* Затемнение фона */}
        <Transition.Child
          as={Fragment}
          enter="ease-in-out duration-500"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in-out duration-500"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-[#3D2B1F]/40 backdrop-blur-sm" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <Transition.Child
                as={Fragment}
                enter="transform transition ease-in-out duration-500"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transform transition ease-in-out duration-500"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <Dialog.Panel className="pointer-events-auto w-screen max-w-md">
                  <div className="flex h-full flex-col bg-[#FFFFF0] py-6 shadow-2xl border-l border-[#3D2B1F]/10">
                    <div className="px-8 flex items-center justify-between border-b border-[#3D2B1F]/5 pb-6">
                      <Dialog.Title className="text-sm uppercase tracking-[0.3em] font-light text-[#3D2B1F]">
                        {title}
                      </Dialog.Title>
                      <button onClick={onClose} className="text-[#3D2B1F]/40 hover:text-[#3D2B1F] transition-colors">
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="relative mt-6 flex-1 px-8 overflow-y-auto font-sans">
                      {children}
                    </div>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </div>
      </Dialog>
    </Transition.Root>
  );
}