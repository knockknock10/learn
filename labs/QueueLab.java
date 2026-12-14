import java.util.*;
import java.util.concurrent.*;

public final class QueueLab {
    record Job(String id, int points) {
        Job {
            if (id == null || id.isBlank() || points <= 0)
                throw new IllegalArgumentException("Invalid job");
        }
    }
    enum Outcome { APPLIED, DUPLICATE }
    static final class Ledger {
        private final ConcurrentMap<String, Integer> effects = new ConcurrentHashMap<>();

        Outcome apply(Job job) {
            // TODO: atomically record a job once; reject reused IDs with different points.
            throw new UnsupportedOperationException("Implement Ledger.apply");
        }
        int count() { return effects.size(); }
        long total() { return effects.values().stream().mapToLong(Integer::longValue).sum(); }
    }
    static void check(boolean ok, String message) {
        if (!ok) throw new AssertionError(message);
    }
    interface Test { void run() throws Exception; }
    static void firstDelivery() {
        Ledger l = new Ledger();
        check(l.apply(new Job("r1", 7)) == Outcome.APPLIED, "first delivery must apply");
        check(l.count() == 1 && l.total() == 7, "one recorded effect");
    }
    static void retryAfterLostAck() {
        Ledger l = new Ledger();
        Job j = new Job("r1", 7);
        l.apply(j); // Pretend the worker loses the acknowledgement after this succeeds.
        check(l.apply(j) == Outcome.DUPLICATE, "redelivery must be a duplicate");
        check(l.count() == 1 && l.total() == 7, "no repeated effect");
    }
    static void distinctJobs() {
        Ledger l = new Ledger();
        l.apply(new Job("r2", 3));
        l.apply(new Job("r1", 7)); // deliberately out of order
        check(l.count() == 2 && l.total() == 10, "distinct IDs apply independently");
    }
    static void conflictingPayload() {
        Ledger l = new Ledger();
        l.apply(new Job("r1", 7));
        boolean rejected = false;
        try { l.apply(new Job("r1", 99)); }
        catch (IllegalArgumentException expected) { rejected = true; }
        check(rejected, "reused ID with different payload must be rejected");
        check(l.count() == 1 && l.total() == 7, "conflict must not change ledger");
    }
    static void concurrentRetries() throws Exception {
        Ledger l = new Ledger();
        ExecutorService pool = Executors.newFixedThreadPool(8);
        CountDownLatch start = new CountDownLatch(1);
        List<Future<Outcome>> results = new ArrayList<>();
        try {
            for (int i = 0; i < 32; i++) results.add(pool.submit(() -> {
                start.await(); return l.apply(new Job("r1", 7));
            }));
            start.countDown();
            int applied = 0;
            for (Future<Outcome> f : results) {
                Outcome result = f.get(5, TimeUnit.SECONDS);
                check(result == Outcome.APPLIED || result == Outcome.DUPLICATE, "invalid outcome");
                if (result == Outcome.APPLIED) applied++;
            }
            check(applied == 1 && l.count() == 1 && l.total() == 7, "only one concurrent effect");
        } finally { pool.shutdownNow(); }
    }
    public static void main(String[] args) {
        String[] names = {"first delivery", "retry after lost ack", "distinct jobs", "conflicting payload", "concurrent retries"};
        Test[] tests = {QueueLab::firstDelivery, QueueLab::retryAfterLostAck, QueueLab::distinctJobs,
            QueueLab::conflictingPayload, QueueLab::concurrentRetries};
        int passed = 0;
        for (int i = 0; i < tests.length; i++) {
            try { tests[i].run(); passed++; System.out.println("PASS " + names[i]); }
            catch (Exception | AssertionError e) { System.out.println("FAIL " + names[i] + ": " + e); }
        }
        System.out.println(passed + "/" + tests.length + " passed");
        if (passed != tests.length) System.exit(1);
    }
}
