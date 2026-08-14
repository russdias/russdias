import OpenSourceWorkItem from '@/components/OpenSourceWorkItem';
import { openSourceWorkItemsData } from '@/lib/constants';

export default function OpenSourceWork() {
  return <section className="site-width border-t hairline py-20"><div className="grid gap-4 md:grid-cols-2">{openSourceWorkItemsData.map((item, idx) => <OpenSourceWorkItem key={item.title} {...item} span="" gradientStyle={item.gradient} textStyle={item.text} idx={idx}/>)}</div></section>;
}
