const CartaoVaga = (props) => {
  return (
    <div className="cartao-vaga">
      <span>Vaga</span>
      <strong>{props.numero}</strong>
    </div>
  );
};

export default CartaoVaga;