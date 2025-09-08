import Student from "./Student";

export default function Parent() {
  return (
    <>
      <h1>Student</h1>
      <Student name="Gowri" age={20} />
      <Student name="Rasi" age={18} />
      {/* <Student /> */}
    </>
  );
}
