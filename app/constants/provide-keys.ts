export const ProvideOriginalSvg = Symbol() as InjectionKey<Ref<string>>
export const ProvideOptimizedSvg = Symbol() as InjectionKey<ComputedRef<string>>
export const ProvideIsDefault = Symbol() as InjectionKey<Ref<boolean>>
export const ProvideIsSvg = Symbol() as InjectionKey<ComputedRef<boolean>>
