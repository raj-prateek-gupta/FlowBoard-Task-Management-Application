import ListCard from "./ListCard";
export default function ListContainer(props) {
  return (
    <>
      {props.lists.map((list) => (
        <ListCard key={list.id} list={list} {...props} />
      ))}
    </>
  );
}
