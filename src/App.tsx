import { useState } from 'react';
import { MultiSelect } from './components';
import type { Option } from './components/MultiSelect/types';

const options = [
  { id: '1', label: 'Education 🎓' },
  { id: '2', label: 'Yeeeah, Science! 🔮' },
  { id: '3', label: 'Art 🎭' },
  { id: '4', label: 'Sport ⚽' },
  { id: '5', label: 'Games 🎮' },
  { id: '6', label: 'Health 🏥' },
];

function App() {
  const [selected, setSelected] = useState<Option[]>([]);

  const handleSelect = (item: Option) => {
    const selectedIds = new Set(selected.map((v) => v.id));
    const exists = selectedIds.has(item.id);
    if (exists) {
      setSelected(selected.filter((i) => i.id !== item.id));
      return;
    }
    setSelected(selected.concat(item));
  };

  return (
    <>
      <section id="center">
        <MultiSelect
          placeHolder="Science"
          value={selected}
          options={options}
          onChange={handleSelect}
        />
      </section>
    </>
  );
}

export default App;
