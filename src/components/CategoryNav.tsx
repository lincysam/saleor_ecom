import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/redux/store';
import { fetchCategoriesRequest } from '@/redux/product/product.actions';
import { useEffect, useState } from 'react';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { ChevronRight, Menu, ChevronDown } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

interface CategoryNavProps {
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
}

export const CategoryNav = ({ mobileOpen = false, onMobileOpenChange }: CategoryNavProps = {}) => {
  const dispatch = useDispatch();
  const { categories } = useSelector((state: RootState) => state.product);
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);
  const [expandedSubcategories, setExpandedSubcategories] = useState<string[]>([]);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategoriesRequest());
    }
  }, [dispatch, categories.length]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev =>
      prev.includes(categoryId)
        ? prev.filter(id => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const toggleSubcategory = (subcategoryId: string) => {
    setExpandedSubcategories(prev =>
      prev.includes(subcategoryId)
        ? prev.filter(id => id !== subcategoryId)
        : [...prev, subcategoryId]
    );
  };

  // Desktop Navigation
  const DesktopNav = () => (
    <div className="hidden md:block border-b bg-background shadow-sm">
      <div className="container mx-auto px-4">
        <NavigationMenu className="py-2">
          <NavigationMenuList className="flex-wrap gap-1">
            {categories.map((category) => (
              <NavigationMenuItem key={category.id}>
                {category.subcategories && category.subcategories.length > 0 ? (
                  <>
                    <NavigationMenuTrigger className="text-sm font-medium hover:bg-accent/50 transition-colors">
                      {category.name}
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid gap-3 p-6 w-[600px] lg:w-[800px] xl:w-[900px]">
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                          {category.subcategories.map((subcategory) => (
                            <div key={subcategory.id} className="space-y-2">
                              <Link
                                to={`/category/${category.id}/${subcategory.id}`}
                                className="block select-none rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground bg-muted/50"
                              >
                                <div className="flex items-center justify-between">
                                  <div className="text-sm font-semibold">{subcategory.name}</div>
                                  <ChevronRight className="h-4 w-4" />
                                </div>
                              </Link>
                              {subcategory.subcategories && subcategory.subcategories.length > 0 && (
                                <div className="ml-3 space-y-1">
                                  {subcategory.subcategories.map((subSubcategory) => (
                                    <Link
                                      key={subSubcategory.id}
                                      to={`/category/${category.id}/${subcategory.id}/${subSubcategory.id}`}
                                      className="block select-none rounded-md px-3 py-2 text-xs leading-none no-underline outline-none transition-colors hover:bg-accent/70 hover:text-accent-foreground"
                                    >
                                      {subSubcategory.name}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </NavigationMenuContent>
                  </>
                ) : (
                  <Link
                    to={`/category/${category.id}`}
                    className="inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                  >
                    {category.name}
                  </Link>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  );

  // Mobile Navigation Sheet
  const MobileNav = () => (
    <Sheet open={mobileOpen} onOpenChange={onMobileOpenChange}>
      <SheetContent side="left" className="w-[85vw] max-w-sm p-0 overflow-y-auto">
        <SheetHeader className="sticky top-0 z-10 bg-background border-b px-4 py-3.5">
          <SheetTitle className="text-lg font-semibold text-left">All Categories</SheetTitle>
        </SheetHeader>
        <div className="py-1">
          {categories.map((category) => {
            const catExpanded = expandedCategories.includes(category.id);
            const hasSubcategories = category.subcategories && category.subcategories.length > 0;

            return (
              <div key={category.id} className="border-b border-border/30 last:border-0">
                <Collapsible open={catExpanded} onOpenChange={() => toggleCategory(category.id)}>
                  <div className="flex items-center">
                    {hasSubcategories ? (
                      <CollapsibleTrigger className="flex-1 flex items-center justify-between px-4 py-3.5 hover:bg-muted/30 active:bg-muted/50 transition-colors text-left">
                        <span className="font-medium text-sm text-foreground">{category.name}</span>
                        <ChevronRight
                          className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${
                            catExpanded ? 'rotate-90' : ''
                          }`}
                        />
                      </CollapsibleTrigger>
                    ) : (
                      <Link
                        to={`/category/${category.id}`}
                        className="flex-1 px-4 py-3.5 hover:bg-muted/30 active:bg-muted/50 transition-colors block"
                        onClick={() => onMobileOpenChange?.(false)}
                      >
                        <span className="font-medium text-sm text-foreground">{category.name}</span>
                      </Link>
                    )}
                  </div>

                  {hasSubcategories && (
                    <CollapsibleContent>
                      <div className="bg-muted/20">
                        {category.subcategories!.map((sub) => {
                          const subExpanded = expandedSubcategories.includes(sub.id);
                          const hasSubSubcategories = sub.subcategories && sub.subcategories.length > 0;

                          return (
                            <div key={sub.id}>
                              <Collapsible
                                open={subExpanded}
                                onOpenChange={() => toggleSubcategory(sub.id)}
                              >
                                <div className="flex items-center border-t border-border/20">
                                  {hasSubSubcategories ? (
                                    <CollapsibleTrigger className="flex-1 flex items-center justify-between pl-8 pr-4 py-3 hover:bg-muted/30 active:bg-muted/50 transition-colors text-left">
                                      <span className="text-sm text-foreground/90">{sub.name}</span>
                                      <ChevronRight
                                        className={`h-3.5 w-3.5 text-muted-foreground transition-transform duration-200 ${
                                          subExpanded ? 'rotate-90' : ''
                                        }`}
                                      />
                                    </CollapsibleTrigger>
                                  ) : (
                                    <Link
                                      to={`/category/${category.id}/${sub.id}`}
                                      className="flex-1 pl-8 pr-4 py-3 hover:bg-muted/30 active:bg-muted/50 transition-colors block"
                                      onClick={() => onMobileOpenChange?.(false)}
                                    >
                                      <span className="text-sm text-foreground/90">{sub.name}</span>
                                    </Link>
                                  )}
                                </div>

                                {hasSubSubcategories && (
                                  <CollapsibleContent>
                                    <div className="bg-muted/30">
                                      {sub.subcategories!.map((subsub) => (
                                        <Link
                                          key={subsub.id}
                                          to={`/category/${category.id}/${sub.id}/${subsub.id}`}
                                          className="block pl-12 pr-4 py-2.5 hover:bg-muted/40 active:bg-muted/60 transition-colors border-t border-border/20"
                                          onClick={() => onMobileOpenChange?.(false)}
                                        >
                                          <span className="text-sm text-foreground/80">{subsub.name}</span>
                                        </Link>
                                      ))}
                                    </div>
                                  </CollapsibleContent>
                                )}
                              </Collapsible>
                            </div>
                          );
                        })}
                      </div>
                    </CollapsibleContent>
                  )}
                </Collapsible>
              </div>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );

  return (
    <>
      <DesktopNav />
      <MobileNav />
    </>
  );
};
