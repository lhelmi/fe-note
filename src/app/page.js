import CardNote from "@/components/CardNote";

export default function Home() {
  const dummy = [
    {
      title : "title test 1",
      content : "<b>desc</b> test desc test <br><i>desc test desc test desc test</i>",
      status : "Private",
      user : {
        profile : "/assets/profile.png",
        username : "user test"
      },
      date : "2-1-2026 14:31PM"
    },
    {
      title : "title test 2",
      content : "<b>desc</b> test desc test <br><i>desc test desc test desc test</i>",
      status : "Protected",
      user : {
        profile : "/assets/profile.png",
        username : "user test"
      },
      date : "2-1-2026 14:32PM"
    },
    {
      title : "title test 3",
      content : "<b>desc</b> test desc test <br><i>desc test desc test desc test</i>",
      status : "Public",
      user : {
        profile : "/assets/profile.png",
        username : "user test"
      },
      date : "2-1-2026 14:33PM"
    },
    {
      title : "title test 4",
      content : "<b>desc</b> test desc test <br><i>desc test desc test desc test</i>",
      status : "Public",
      user : {
        profile : "/assets/profile.png",
        username : "user test"
      },
      date : "2-1-2026 14:34PM"
    },
  ]
  return (
    <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-4">
      {dummy.map((item, i) => (
        <div key={i}>
          <CardNote note={item} />
        </div>
      ))}
    </div>
  );
}
