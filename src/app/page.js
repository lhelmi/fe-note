import CardNote from "@/components/CardNote";

export default function Home() {
  const dummy = {
    title : "title test",
    content : "<b>desc</b> test desc test <br><i>desc test desc test desc test</i>",
    user : {
      profile : "/assets/profile.png",
      username : "user test"
    },
    date : "2-1-2026 14:31PM"

  }
  return (
    <div>
      <CardNote note={dummy} />
    </div>
  );
}
