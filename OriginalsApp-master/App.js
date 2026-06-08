import { useMemo, useState } from 'react';

import LoginScreen from './src/screens/LoginScreen';
import TourScreen from './src/screens/TourScreen';
import ContactScreen from './src/screens/ContactScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import ConfirmationScreen from './src/screens/ConfirmationScreen';

import SideMenu from './src/components/SideMenu';

export default function App() {
const [step, setStep] = useState('login');
const [menuOpen, setMenuOpen] = useState(false);

const screen = useMemo(() => {
switch (step) {
case 'login':
return (
<LoginScreen
onNext={() => setStep('tour')}
/>
);

case 'tour':
return (
<TourScreen
onNext={() => setStep('contact')}
onMenu={() => setMenuOpen(true)}
/>
);

case 'contact':
return (
<ContactScreen
onNext={() => setStep('payment')}
onMenu={() => setMenuOpen(true)}
/>
);

case 'payment':
return (
<PaymentScreen
onConfirm={() => setStep('confirmed')}
onMenu={() => setMenuOpen(true)}
/>
);

default:
return (
<ConfirmationScreen
onMenu={() => setMenuOpen(true)}
/>
);
}
}, [step]);

return (
<>
{screen}

<SideMenu
visible={menuOpen}
onClose={() => setMenuOpen(false)}
/>
</>
);
}