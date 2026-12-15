// Complete console programs. Expected lines are checked with a real JDK in the test suite.
const JAVA_EXAMPLES=[
  ['Marks','Follow the stream',`import java.util.List;

public class Marks {
  public static void main(String[] args) {
    var marks = List.of(56, 60, 90);
    var filteredFirst = marks.stream()
        .filter(x -> x >= 60).map(x -> x + 5).toList();
    var raisedFirst = marks.stream()
        .map(x -> x + 5).filter(x -> x >= 60).toList();
    System.out.println(filteredFirst);
    System.out.println(raisedFirst);
    System.out.println(marks);
  }
}`,'[65, 95]\n[61, 65, 95]\n[56, 60, 90]','The first rule drops 56 before the bonus. The second gives it five points first. The original list keeps all three marks.'],
  ['ImportRows','Keep the failing row and cause',`public class ImportRows {
  static final class BadRow extends Exception {
    private final int row;

    BadRow(int row, Throwable cause) {
      super("Bad row " + row, cause);
      this.row = row;
    }
  }

  static int parse(int row, String text) throws BadRow {
    try {
      return Integer.parseInt(text);
    } catch (NumberFormatException cause) {
      throw new BadRow(row, cause);
    }
  }

  public static void main(String[] args) {
    try {
      System.out.println(parse(11, "20"));
      System.out.println(parse(12, "x"));
      System.out.println("finished");
    } catch (BadRow e) {
      System.out.println(e.getMessage());
      System.out.println(e.getCause().getClass().getSimpleName());
    }
  }
}`,'20\nBad row 12\nNumberFormatException','The first conversion succeeds. The second throws before println receives a value, so execution moves to the catch and skips finished.'],
  ['ThreadOrder','Observe run, start and join',`public class ThreadOrder {
  public static void main(String[] args) throws InterruptedException {
    Thread caller = Thread.currentThread();
    Thread worker = new Thread(() ->
        System.out.println(Thread.currentThread() == caller));
    System.out.println(worker.getState());
    worker.run();   // Ordinary call on the caller
    worker.start(); // The new thread invokes run
    worker.join();
    System.out.println(worker.isAlive());
    System.out.println(worker.getState());
  }
}`,'NEW\ntrue\nfalse\nfalse\nTERMINATED','Calling run directly on this platform thread does not start it. start schedules the worker. join makes both final observations deterministic.'],
  ['Mailbox','Wait for a condition',`public class Mailbox {
  private final Object lock = new Object();
  private String message;

  void send(String value) {
    synchronized (lock) {
      message = value;
      lock.notifyAll();
    }
  }

  String receive() throws InterruptedException {
    synchronized (lock) {
      while (message == null) lock.wait();
      return message;
    }
  }

  public static void main(String[] args) throws InterruptedException {
    Mailbox box = new Mailbox();
    Thread reader = new Thread(() -> {
      try {
        System.out.println(box.receive());
      } catch (InterruptedException e) {
        Thread.currentThread().interrupt();
      }
    });
    reader.start();
    box.send("ready");
    reader.join();
    System.out.println("done");
  }
}`,'ready\ndone','This example has a single message and reader. If send runs first the reader sees the stored value. If receive runs first it gives up the monitor while waiting.'],
  ['CountJobs','Combine two workers safely',`import java.util.concurrent.atomic.AtomicInteger;

public class CountJobs {
  public static void main(String[] args) throws InterruptedException {
    AtomicInteger done = new AtomicInteger();
    Runnable task = () -> {
      for (int i = 0; i < 1000; i++) done.incrementAndGet();
    };
    Thread a = new Thread(task);
    Thread b = new Thread(task);
    a.start();
    b.start();
    a.join();
    b.join();
    System.out.println(done.get());
  }
}`,'2000','Each increment is atomic. Both threads finish before the result is read. A single successful run with a plain counter would not prove that alternative safe.']
];
function javaWorkbench(){
  return prepBox('Java output lab',prepText('Work through these complete programs here. Type the printed lines, one per line. The checker compares your prediction with a verified run. To edit and execute a program, download it and use a JDK 17 or newer.')+
    `<label>Program<select id="program">${JAVA_EXAMPLES.map(([name,title],i)=>`<option value="${i}">${esc(title)}</option>`).join('')}</select></label><div id="program-body" class="pp-flow"></div>`);
}
function wireWorkbench(){
  const select=prepEl('program');
  if(!select)return;
  const show=()=>{
    const [name,title,source,expected,why]=JAVA_EXAMPLES[Number(select.value)];
    const area=prepEl('program-body');
    area.innerHTML=prepCode(source)+notesEditor({id:'program-output',label:'What prints?',placeholder:'One line for each println that runs'})+
      `<div class="pp-actions"><button class="pp-btn pp-main" id="program-check">Check output</button><button class="pp-btn" id="program-download">Download ${name}.java</button></div>
       <div id="program-result" role="status"></div>`+prepDetail('Trace the answer',prepCode(expected)+prepText(why))+
       prepDetail('Run on your laptop',prepText('Open a terminal in the download folder. Compile the source, then launch the class.')+prepCode('javac '+name+'.java\njava '+name));
    wireNotes('prediction:'+name,'program-output');
    const input=prepEl('program-output'),result=prepEl('program-result');
    input.addEventListener('input',()=>{result.textContent=''});
    prepEl('program-check').onclick=()=>{
      const lines=input.value.trim().split('\n').map(v=>v.trim()),correct=expected.split('\n');
      const pos=Array.from({length:Math.max(lines.length,correct.length)},(_,i)=>i).find(i=>lines[i]!==correct[i]);
      result.textContent=pos===undefined?'Every line matches. '+why:'Recheck line '+(pos+1)+'. Trace which statement runs next, or open the answer below.';
    };
    prepEl('program-download').onclick=()=>prepDownload(name+'.java',source+'\n','text/plain');
  };
  select.onchange=show;show();
}
