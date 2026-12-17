import { redirect } from 'next/navigation';

/** O cadastro e a edição de sensor são feitos no modal da lista. */
export default function SensorCreatePage() {
  redirect('/company/sensors');
}
