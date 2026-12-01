import Example from '../components/Example';
import HooksExample from '../components/HooksExample';
import PizzaForms from '../components/PizzaForm';
import TestForm from '../components/TestForm';

const Demo = () => {
  return (
    <div>
      <h3>
        <button className="bg-pink-600 hover:bg-fuchsia-300 p-4 text-neutral-300 transition-colors duration-500 hover:text-gray-800">
          TESTIBUTTON
        </button>
      </h3>
      <h2>Tänne on tulossa HOOKS demo</h2>
      <Example />
      <h3>Hooks Example wsk sivuilta</h3>
      <HooksExample />
      <h3>Form Example</h3>
      <TestForm />
      <PizzaForms />
    </div>
  );
};

export default Demo;
