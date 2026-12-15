import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <section className="bg-white py-32">
      <div className="container-page text-center">
        <p className="eyebrow">404</p>
        <h1 className="mt-3 text-4xl font-extrabold sm:text-5xl">We couldn't find that page</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-600">
          The link may be out of date. Head back home or take a look at our work.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button to="/">Back to home</Button>
          <Button to="/work" variant="ghost">
            See our work
          </Button>
        </div>
      </div>
    </section>
  );
}
