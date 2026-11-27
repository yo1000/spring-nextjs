'use client';

import {ArrowLongLeftIcon, ArrowLongRightIcon} from '@heroicons/react/20/solid'

export type PageProps = {
    size: number;
    number: number;
    totalElements: number;
    totalPages: number;
    onClick: (page: number) => void;
};

export default function Paginator({size, number = 0, totalElements, totalPages = 1, onClick}: PageProps) {
    const page = number;
    const first = number === 0;
    const last = number === totalPages - 1;
    const empty = totalElements === 0;

    const initArray = (from: number, to: number) => {
        const a = new Array<number>();
        for (let i = from; i <= to; i++) {
            a.push(i);
        }
        return a;
    };

    const createPages = (from: number, to: number, page: number, totalPages: number) => {
        const firstArray = initArray(0, Math.min(2, totalPages - 1));
        const middleArray = initArray(Math.max(0, page - 2), Math.min(page + 2, totalPages - 1));
        const lastArray = initArray(totalPages - 3, totalPages - 1);

        const mergedArray = Array.from(new Set([...firstArray, ...middleArray, ...lastArray]));
        const pageArray = new Array<number | null>();

        for (let i = 0; i < mergedArray.length; i++) {
            const el = mergedArray[i];
            if (i > 0 && el - 1 !== mergedArray[i - 1]) {
                pageArray.push(null);
            }
            pageArray.push(el);
        }

        return pageArray;
    };

    const pages = (totalPages < 12
        ? initArray(0, totalPages - 1)
        : createPages(0, totalPages - 1, page, totalPages))
        .map(el => (el || el === 0
            ? {
                page: el,
                pageLabel: el + 1,
                current: el === page
            }
            : null));

    return (
        <nav className="flex items-center justify-between border-t border-neutral-200 overflow-x-auto px-4 sm:px-0 -mx-4 sm:-mx-6 lg:-mx-8">
            <div className="flex flex-1 overflow-x-auto -mx4 sm:mx-6 lg:mx-8">
                <div className="-mt-px flex w-0 flex-1">
                    {pages?.length <= 1 || first
                        ? <></>
                        : (
                            <button className="inline-flex items-center border-t-2 border-transparent pr-1 pt-4 text-sm font-medium text-neutral-500 hover:border-neutral-300 hover:text-neutral-700"
                                onClick={() => {
                                    onClick(page - 1);
                                }}>
                                <ArrowLongLeftIcon className="mr-3 h-5 w-5 text-neutral-400" aria-hidden="true"/>
                                Previous
                            </button>
                        )
                    }
                </div>
                <div className="hidden md:-mt-px md:flex">
                    {pages.map((p, index) => (
                        p ? (
                            <button key={`page-${index}-${p.page}`} className={p.current
                                ? `inline-flex items-center border-t-2 border-primary-500 px-4 pt-4 text-sm font-medium text-primary-600`
                                : `inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-neutral-500 hover:border-neutral-300 hover:text-neutral-700`}
                                    onClick={() => {
                                        onClick(p!.page);
                                    }}>
                                {p.pageLabel}
                            </button>
                        ) : (
                            <span key={`page-${index}`} className="inline-flex items-center border-t-2 border-transparent px-4 pt-4 text-sm font-medium text-neutral-500">
                                ...
                            </span>
                        )
                    ))}
                </div>
                <div className="-mt-px flex w-0 flex-1 justify-end">
                    {pages?.length <= 1 || last
                        ? <></>
                        : (
                            <button className="inline-flex items-center border-t-2 border-transparent pl-1 pt-4 text-sm font-medium text-neutral-500 hover:border-neutral-300 hover:text-neutral-700"
                                    onClick={() => {
                                        onClick(page + 1);
                                    }}>
                                Next
                                <ArrowLongRightIcon className="ml-3 h-5 w-5 text-neutral-400" aria-hidden="true"/>
                            </button>
                        )
                    }
                </div>
            </div>
        </nav>
    )
}
